#!/usr/bin/env bash
set -euo pipefail

here=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
parts="$here/layers"
mkdir -p "$parts"
export MAGICK_THREAD_LIMIT=1
export MAGICK_MEMORY_LIMIT=192MiB
export MAGICK_MAP_LIMIT=256MiB

# Generate full-canvas RGBA anatomy plates (blank face, spotless hair, separated eyes/brows).
python3 "$here/build-layers.py"

# Trim each plate while preserving exact PSD canvas offsets and 32-bit TrueColorAlpha
# (single-color layers like eyebrows collapse to grayscale/palette without PNG32:).
for name in \
  back-hair body neck face \
  eyewhite-r eyewhite-l iris-r iris-l eyelash-r eyelash-l eyebrow-r eyebrow-l \
  mouth mouth-open front-hair; do
  magick "$parts/$name.full.png" -trim -type TrueColorAlpha "PNG32:$parts/$name.png"
  rm -f "$parts/$name.full.png"
done

# Sanity checks: blank face interior and mouth underpaint must remain 100% opaque.
read -r face_x face_y < <(magick "$parts/face.png" -format '%X %Y\n' info:)
for y in 476 530 550 580 607 640; do
  alpha=$(magick "$parts/face.png" -format "%[fx:p{$((512-face_x)),$((y-face_y))}.a]" info:)
  if [[ "$alpha" != 1 ]]; then
    echo "Unexpected transparent face interior at 512,$y (alpha=$alpha)" >&2
    exit 1
  fi
done
mouth_alpha=$(magick "$parts/face.png" +repage \
  -crop "120x60+$((452-face_x))+$((578-face_y))" -alpha extract -format '%[fx:minima]' info:)
if [[ "$mouth_alpha" != 1 ]]; then
  echo "Mouth underpaint contains a translucent rim (min alpha=$mouth_alpha)" >&2
  exit 1
fi

# Assemble 15-layer PSD (layer 0 composite + 15 PSD2Live-recognized drawable layers).
magick "$here/composite-reference.png" \
  \( "$parts/back-hair.png" -set label 'back hair' \) \
  \( "$parts/body.png" -set label 'topwear body' \) \
  \( "$parts/neck.png" -set label 'neck' \) \
  \( "$parts/face.png" -set label 'face' \) \
  \( "$parts/eyewhite-r.png" -set label 'eyewhite-r' \) \
  \( "$parts/eyewhite-l.png" -set label 'eyewhite-l' \) \
  \( "$parts/iris-r.png" -set label 'iris-r' \) \
  \( "$parts/iris-l.png" -set label 'iris-l' \) \
  \( "$parts/eyelash-r.png" -set label 'eyelash-r' \) \
  \( "$parts/eyelash-l.png" -set label 'eyelash-l' \) \
  \( "$parts/eyebrow-r.png" -set label 'eyebrow-r' \) \
  \( "$parts/eyebrow-l.png" -set label 'eyebrow-l' \) \
  \( "$parts/mouth.png" -set label 'mouth close' \) \
  \( "$parts/mouth-open.png" -set label 'mouth open' \) \
  \( "$parts/front-hair.png" -set label 'front hair' \) \
  -depth 8 -type TrueColorAlpha "$here/takina-chibi.psd"
echo "$here/takina-chibi.psd"
