// A continuous sheet, including the border. Work in units of the short side
// so the footprint of a fingertip stays circular on landscape prints.
const vertex = `#version 300 es
uniform vec2 size;
uniform vec3 press;
out vec2 uv;
out vec3 surface;
out vec2 slope;
flat out vec2 lean;
const int N = 48;
const vec2 corners[6] = vec2[6](vec2(0,0),vec2(1,0),vec2(0,1),
                               vec2(0,1),vec2(1,0),vec2(1,1));
void main() {
  int cell = gl_VertexID / 6;
  uv = (vec2(cell % N, cell / N) + corners[gl_VertexID % 6]) / float(N);
  vec2 p = (uv - .5) * size;
  vec2 d = (uv - press.xy) * size;
  // Tilt around the centre first. Keep the far corner inside the canvas.
  lean = 2. * press.z * (press.xy - .5);
  vec2 tilt = -.08 * lean / size;
  float cosine = sqrt(1. - dot(tilt, tilt));
  float depth = dot(p, tilt);
  vec2 rotated = p - tilt * depth / (1. + cosine);

  // Stiff stock only yields slightly under the pointer.
  const float flex = .008;
  const float radius2 = .19;
  float bend = press.z * flex * exp(-dot(d,d) / radius2);
  float z = depth - bend;
  slope = tilt / cosine + (2. * bend / radius2) * d;
  surface = vec3(rotated,z);
  vec2 projected = (rotated + vec2(.035,-.065)*z) / (1.0 - z*.54);
  gl_Position = vec4(projected * vec2(2.,-2.) / (size*1.08), 0., 1.);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D photo;
uniform vec4 aperture;
uniform float frameWidth;
uniform vec2 axis;
uniform float azimuth;
uniform vec3 paper[3];
in vec2 uv;
in vec3 surface;
in vec2 slope;
flat in vec2 lean;
out vec4 pixel;
void main() {
  vec2 st = (uv-aperture.xy) / aperture.zw;
  vec2 edges = min(st,1.-st)/fwidth(st);
  float coating = smoothstep(-.6,1.9,min(edges.x,edges.y));
  float t = clamp(.5+dot(uv-.5,axis),0.,1.);
  vec3 stock = mix(mix(paper[0],paper[1],min(t*2.,1.)),paper[2],max(0.,t*2.-1.));
  vec2 sampleUV = vec2(.5 + (st.x - .5) * frameWidth, st.y);
  vec3 ink = texture(photo,sampleUV).rgb;
  float luma = dot(ink,vec3(.213,.715,.072));
  ink = (mix(vec3(luma),ink,.92)-.5)*.94+.5;
  vec3 base = mix(stock,ink,coating);

  // The normal and the reflected view both change as the sheet bows.
  vec3 n = normalize(vec3(-slope,1.));
  vec3 view = normalize(vec3(0.,0.,1.85)-surface);
  vec3 ray = reflect(-view,n);
  vec2 source = vec2(cos(azimuth),sin(azimuth));
  vec3 key = normalize(vec3(.86*source,1.));
  float light = dot(n,key)-key.z;
  // Project a finite strip light into the reflected view. The glossy
  // emulsion resolves its edge, while the paper scatters only the halo.
  // Keep the emitter anchored. Exaggerate foreshortening slightly so
  // the angle reads even with the small range of motion of a stiff print.
  vec2 center = .182 * source;
  vec2 r = ray.xy / max(ray.z,.25) - center;
  float angle = azimuth + 1.12 * dot(lean,vec2(source.y,-source.x));
  vec2 transverse = vec2(cos(angle),sin(angle));
  vec2 tangent = vec2(-transverse.y,transverse.x);
  float facing = dot(lean,transverse);
  float along = dot(r,tangent) * (1. + .16*abs(dot(lean,tangent)));
  float across = dot(r,transverse) / (1. - .24*facing);
  float edge = abs(across) - .031;
  float panel = (1.-smoothstep(-.018,.032,edge))
                * (1.-smoothstep(.14,.39,abs(along)));
  float halo = exp(-96.*across*across - 7.*along*along);
  float grazing = 1.-max(0.,dot(n,view));
  float gloss = .006*halo + coating*(.104*panel + .031*halo)
                * (1.+2.*grazing) * (1.+.24*facing);
  // Hash in paper coordinates so the fibres stay on the sheet during flex.
  vec3 seed = fract(floor(uv * vec2(textureSize(photo,0))).xyx * .1031);
  seed += dot(seed, seed.yzx + 33.33);
  float grain = fract((seed.x + seed.y) * seed.z) - .5;
  base *= 1.+.56*light+.05*dot(uv-.5,source);
  base += grain*mix(.042,.006,coating);
  // Blend in approximately linear light so dark ink can reflect a bright source.
  vec3 reflected = mix(base*base,vec3(.92,.96,1.),gloss);
  pixel = vec4(sqrt(reflected),1.);
}`;

function renderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { antialias: true, depth: false });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program));
    return;
  }
  gl.useProgram(program);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) {
    gl.texParameteri(gl.TEXTURE_2D, wrap, gl.CLAMP_TO_EDGE);
  }
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const pressure = uniform("press");
  return {
    load(img: HTMLImageElement, azimuth: number) {
      gl.uniform1f(uniform("azimuth"), azimuth);
      gl.uniform1f(
        uniform("frameWidth"),
        img.classList.contains("widescreen")
          ? (16 * img.naturalHeight) / (9 * img.naturalWidth)
          : 1,
      );
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
    },
    resize(viewer: HTMLDialogElement, img: HTMLImageElement) {
      const w = viewer.clientWidth,
        h = viewer.clientHeight;
      const short = Math.min(w, h);
      const scale = Math.min(devicePixelRatio, 2, 2400 / Math.max(w, h));
      canvas.width = Math.round(w * 1.08 * scale);
      canvas.height = Math.round(h * 1.08 * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniform("size"), w / short, h / short);
      gl.uniform4f(
        uniform("aperture"),
        img.offsetLeft / w,
        img.offsetTop / h,
        img.width / w,
        img.height / h,
      );
      const css = getComputedStyle(viewer);
      const angle =
        (parseFloat(css.getPropertyValue("--angle")) * Math.PI) / 180;
      const x = w * Math.sin(angle),
        y = -h * Math.cos(angle);
      const span = Math.abs(x) + Math.abs(y);
      gl.uniform2f(uniform("axis"), x / span, y / span);
      const colors = ["--first", "--middle", "--last"].flatMap((name) => {
        const hex = css.getPropertyValue(name).trim();
        if (hex.length === 4) return [...hex.slice(1)].map(c => parseInt(c, 16) / 15);
        return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
      });
      gl.uniform3fv(uniform("paper[0]"), colors);
    },
    draw(x: number, y: number, z: number) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform3f(pressure, x, y, z);
      gl.drawArrays(gl.TRIANGLES, 0, 48 * 48 * 6);
    },
  };
}

export function printSurface(viewer: HTMLDialogElement) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let gpu = reduced.matches ? undefined : renderer(canvas);
  let current: HTMLImageElement | undefined;
  let azimuth = 0;
  let frame = 0,
    last = 0;
  const pos = [0.5, 0.5, 0],
    target = [...pos],
    velocity = [0, 0, 0];

  function draw() {
    const [x, y, z] = pos as [number, number, number];
    gpu?.draw(x, y, z);
    canvas.style.setProperty(
      "--dx",
      `${(0.5 - x) * z * 18 - 9 * Math.cos(azimuth)}px`,
    );
    canvas.style.setProperty(
      "--dy",
      `${(0.5 - y) * z * 18 - 9 * Math.sin(azimuth)}px`,
    );
  }
  function tick(time: number) {
    const dt = Math.min(0.025, (time - last) / 1000);
    last = time;
    frame = 0;
    let moving = false;
    for (let i = 0; i < 3; i++) {
      const delta = target[i]! - pos[i]!;
      velocity[i] = velocity[i]! + (580 * delta - 44 * velocity[i]!) * dt;
      pos[i] = pos[i]! + velocity[i]! * dt;
      if (Math.abs(delta) + Math.abs(velocity[i]!) > 0.001) moving = true;
    }
    if (moving) frame = requestAnimationFrame(tick);
    else {
      pos.splice(0, 3, ...target);
      velocity.fill(0);
    }
    draw();
  }
  function press(depth: number, x = target[0]!, y = target[1]!) {
    if (!current || reduced.matches) return;
    if (!pos[2] && !frame) {
      pos[0] = x;
      pos[1] = y;
    }
    target.splice(0, 3, x, y, depth);
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function resize() {
    if (!current || !viewer.open || !gpu) return;
    gpu.resize(viewer, current);
    draw();
    viewer.classList.add("flexing");
  }
  const observer = new ResizeObserver(resize);
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    observer.disconnect();
    current = undefined;
    pos[2] = target[2] = 0;
    velocity.fill(0);
    viewer.classList.remove("flexing");
  }
  canvas.addEventListener("webglcontextlost", () => {
    gpu = undefined;
    stop();
  });
  let down: PointerEvent | undefined;
  let dragged = false;
  function move(event: PointerEvent) {
    if (!event.isPrimary) return;
    if (
      down &&
      Math.hypot(event.clientX - down.clientX, event.clientY - down.clientY) > 6
    )
      dragged = true;
    const rect = viewer.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) return press(0);
    press(down ? 1 : 0.82, x, y);
  }
  viewer.onpointerdown = (event) => {
    if (!event.isPrimary) return;
    down = event;
    dragged = false;
    move(event);
  };
  viewer.onpointermove = move;
  viewer.onpointerup = (event) => {
    down = undefined;
    if (event.pointerType === "mouse") move(event);
    else press(0);
  };
  viewer.onpointercancel = viewer.onpointerleave = () => {
    down = undefined;
    press(0);
  };
  viewer.onclick = (event) => {
    if (!dragged || !event.detail) viewer.close();
    dragged = false;
  };
  viewer.onclose = () => {
    if (!viewer.open) stop();
  };
  return (img: HTMLImageElement) => {
    stop();
    viewer.replaceChildren(img, canvas);
    viewer.showModal();
    if (!gpu || reduced.matches) return;
    void img
      .decode()
      .then(() => {
        if (!gpu || !viewer.open || img.parentElement !== viewer) return;
        current = img;
        // Sample once per opening, independent of pointer and resize events.
        azimuth = Math.random() * 2 * Math.PI;
        gpu.load(img, azimuth);
        resize();
        observer.observe(viewer);
      })
      .catch(() => {
        if (img.parentElement === viewer) stop();
      });
  };
}
