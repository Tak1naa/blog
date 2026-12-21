#!/usr/bin/env python3
"""Build separated Live2D anatomy layers for takina-chibi.psd.

Produces a blank face plate (no baked eye sockets, bang lines, or mouth halo),
spotless back/front hair preserving Takina's straight hime bangs, and
independent eye anatomy (eyewhite, iris, upper eyelash arch, eyebrow) so
PSD2Live 1.4.2 rigs clean blinking, winking, gaze tracking, and brow motion.
"""

from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ART_DIR = Path(__file__).resolve().parent
OUT_DIR = ART_DIR / "layers"
OUT_DIR.mkdir(parents=True, exist_ok=True)

base_img = Image.open(ART_DIR / "base-transparent.png").convert("RGBA")
face_ref_img = Image.open(ART_DIR / "face-reference.raw.png").convert("RGBA")
hair_full_img = Image.open(ART_DIR / "hair-reference-full.raw.png").convert("RGBA")
front_ref_img = Image.open(ART_DIR / "front-reference.raw.png").convert("RGBA")
body_back_img = Image.open(ART_DIR / "matte-body-backpaint.png").convert("RGBA")
mouth_open_raw = Image.open(ART_DIR / "mouth-open.raw.png").convert("RGBA")

W, H = base_img.size  # 1024 x 1536
base = np.array(base_img, dtype=np.float32)
R, G, B, A = base[:, :, 0], base[:, :, 1], base[:, :, 2], base[:, :, 3]
yy, xx = np.mgrid[0:H, 0:W]


def alpha_level(arr, lo=0.40, hi=0.90):
    out = arr.copy()
    a = np.clip((out[:, :, 3] / 255.0 - lo) / (hi - lo), 0.0, 1.0)
    out[:, :, 3] = a * 255.0
    return out


def to_rgba_img(arr):
    return Image.fromarray(np.clip(np.round(arr), 0, 255).astype(np.uint8), "RGBA")


def largest_components(mask_bool, min_pixels=80):
    h, w = mask_bool.shape
    visited = np.zeros((h, w), dtype=bool)
    keep = np.zeros((h, w), dtype=bool)
    ys, xs = np.where(mask_bool)
    for y0, x0 in zip(ys, xs):
        if visited[y0, x0]:
            continue
        q = deque([(y0, x0)])
        visited[y0, x0] = True
        comp = [(y0, x0)]
        while q:
            cy, cx = q.popleft()
            for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                if 0 <= ny < h and 0 <= nx < w and mask_bool[ny, nx] and not visited[ny, nx]:
                    visited[ny, nx] = True
                    q.append((ny, nx))
                    comp.append((ny, nx))
        if len(comp) >= min_pixels:
            for cy, cx in comp:
                keep[cy, cx] = True
    return keep


def composite_over(dst_rgba, src_rgba):
    sa = src_rgba[:, :, 3:4] / 255.0
    da = dst_rgba[:, :, 3:4] / 255.0
    oa = sa + da * (1.0 - sa)
    safe_oa = np.where(oa > 1e-6, oa, 1.0)
    rgb = (src_rgba[:, :, :3] * sa + dst_rgba[:, :, :3] * da * (1.0 - sa)) / safe_oa
    out = np.zeros_like(dst_rgba)
    out[:, :, :3] = np.where(oa > 1e-6, rgb, 0.0)
    out[:, :, 3:4] = oa * 255.0
    return out


def mask_ellipse(cx, cy, rx, ry):
    return (((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2) <= 1.0


def soft_mask(bool_mask, radius=1.2):
    im = Image.fromarray((bool_mask.astype(np.uint8) * 255), "L")
    if radius > 0:
        im = im.filter(ImageFilter.GaussianBlur(radius))
    return np.array(im, dtype=np.float32) / 255.0


def dilate_mask(bool_mask, size=3):
    im = Image.fromarray((bool_mask.astype(np.uint8) * 255), "L")
    im = im.filter(ImageFilter.MaxFilter(size))
    return np.array(im) > 127


def erode_mask(bool_mask, size=3):
    im = Image.fromarray((bool_mask.astype(np.uint8) * 255), "L")
    im = im.filter(ImageFilter.MinFilter(size))
    return np.array(im) > 127


def bezier(p0, p1, p2, p3, steps=120):
    res = []
    for i in range(steps + 1):
        u = i / steps
        x = ((1 - u) ** 3) * p0[0] + 3 * ((1 - u) ** 2) * u * p1[0] + 3 * (1 - u) * (u ** 2) * p2[0] + (u ** 3) * p3[0]
        y = ((1 - u) ** 3) * p0[1] + 3 * ((1 - u) ** 2) * u * p1[1] + 3 * (1 - u) * (u ** 2) * p2[1] + (u ** 3) * p3[1]
        res.append((x, y, u))
    return res


# Affine RGB calibration matching Chromium-rendered VP9 companion videos (BT.601/709
# YUV pipeline) so Live2D -> video -> Live2D transitions have zero visible color shift.
VIDEO_COLOR_MATRIX = np.array(
    [
        [0.91481, -0.00846, 0.06068],
        [-0.01048, 0.90551, -0.06522],
        [0.09154, 0.10744, 0.98782],
    ],
    dtype=np.float32,
)
VIDEO_COLOR_BIAS = np.array([0.00275, 0.00554, 0.00235], dtype=np.float32) * 255.0


def match_video_color(arr):
    out = arr.copy()
    rgb = out[:, :, :3] @ VIDEO_COLOR_MATRIX + VIDEO_COLOR_BIAS
    out[:, :, :3] = np.clip(rgb, 0.0, 255.0)
    return out


def save_layer(name, img_or_arr):
    arr = (
        np.array(img_or_arr.convert("RGBA"), dtype=np.float32)
        if isinstance(img_or_arr, Image.Image)
        else img_or_arr
    )
    to_rgba_img(match_video_color(arr)).save(OUT_DIR / f"{name}.full.png")


# ---------------------------------------------------------------------------
# 1. HAIR MASKS (Front Hair & Back Hair)
# ---------------------------------------------------------------------------
ref_alpha = A > 127
hair_fill = alpha_level(np.array(hair_full_img, dtype=np.float32), 0.40, 0.90)
hair_envelope = dilate_mask(hair_fill[:, :, 3] > 30, 5)

eyes_excl = mask_ellipse(386, 484, 72, 54) | mask_ellipse(634, 484, 72, 54)
front_ref_raw_alpha = np.array(front_ref_img, dtype=np.float32)[:, :, 3] > 180
brows_excl = (
    (yy >= 384)
    & (yy <= 416)
    & (((xx >= 304) & (xx <= 452)) | ((xx >= 568) & (xx <= 716)))
    & (~dilate_mask(front_ref_raw_alpha, 3))
)

hair_color = (
    (yy < 962)
    & ((yy < 600) | (xx < 395) | (xx > 635))
    & (~eyes_excl)
    & (~brows_excl)
    & hair_envelope
    & (R < 135)
    & (G < R * 1.18 + 6)
    & ((B - G) < 44)
    & (B > R * 0.84)
    & ref_alpha
)
hair_color_clean = largest_components(hair_color, min_pixels=180)
front_ref = alpha_level(np.array(front_ref_img, dtype=np.float32), 0.40, 0.90)
front_ref_alpha = front_ref[:, :, 3] / 255.0
front_ref_dilated = (
    np.array(
        Image.fromarray(np.clip(front_ref_alpha * 255, 0, 255).astype(np.uint8), "L").filter(
            ImageFilter.MaxFilter(7)
        ),
        dtype=np.float32,
    )
    / 255.0
)
front_ref_support = np.where(yy > 410, front_ref_dilated, front_ref_alpha)
side_support = ((yy >= 560) & (yy < 962) & ((xx < 385) | (xx > 645))).astype(np.float32)
front_support = np.maximum(front_ref_support, side_support)

front_hair_a = np.where(hair_color_clean & (~eyes_excl) & (~brows_excl), front_support * (A / 255.0), 0.0)
front_hair_keep = largest_components(front_hair_a > 0.25, min_pixels=4000)
front_hair = base.copy()
front_hair[:, :, 3] = np.where(front_hair_keep, front_hair_a * 255.0, 0.0)
save_layer("front-hair", front_hair)

face_interior_for_backhair = mask_ellipse(510, 495, 200, 145) & (yy > 380)
visible_hair_paint = base.copy()
visible_hair_paint[:, :, 3] = np.where(hair_color_clean & (~face_interior_for_backhair), A, 0.0)
back_hair = composite_over(hair_fill, visible_hair_paint)
back_alpha = np.where(hair_envelope, np.maximum(hair_fill[:, :, 3], visible_hair_paint[:, :, 3]), 0.0)
back_alpha_keep = largest_components(back_alpha > 40, min_pixels=500)
back_hair[:, :, 3] = np.where(back_alpha_keep, back_alpha, 0.0)
save_layer("back-hair", back_hair)

# ---------------------------------------------------------------------------
# 2. SEAMLESS BLANK FACE PLATE
# ---------------------------------------------------------------------------
face_ref = alpha_level(np.array(face_ref_img, dtype=np.float32), 0.40, 0.90)
sample_mask = (yy >= 550) & (yy <= 590) & (xx >= 460) & (xx <= 560) & (~mask_ellipse(510, 564, 12, 14))
base_skin_mean = base[sample_mask, :3].mean(axis=0)
ref_skin_mean = face_ref[sample_mask, :3].mean(axis=0)
tint_delta = base_skin_mean - ref_skin_mean
face_ref_matched = face_ref.copy()
skin_weight = np.clip((face_ref[:, :, 3] - 120.0) / 135.0, 0.0, 1.0)[:, :, None]
is_bright_skin = (face_ref[:, :, 0:1] > 180.0).astype(np.float32)
face_ref_matched[:, :, :3] = np.clip(
    face_ref[:, :, :3] + tint_delta[None, None, :] * skin_weight * is_bright_skin, 0, 255
)

eye_excl_r = mask_ellipse(382, 476, 112, 95)
eye_excl_l = mask_ellipse(640, 476, 112, 95)
mouth_excl = mask_ellipse(511, 607, 60, 26)
bangs_excl = (yy < 485) & (xx > 295) & (xx < 729)

skin_px = (yy >= 455) & (yy <= 668) & (xx >= 210) & (xx <= 815) & (R > 140) & ((R - B) > 25) & ref_alpha
jaw_zone = (yy >= 540) & (yy <= 668) & (xx >= 270) & (xx <= 754)
skin_lower = skin_px & jaw_zone
jaw_outline = dilate_mask(skin_lower, 7) & (~skin_lower) & ref_alpha & (R < 150) & (yy >= 545) & (yy <= 668)
ear_zone = (yy >= 480) & (yy <= 595) & ((xx < 306) | (xx > 718)) & (xx >= 215) & (xx <= 808)
ear_skin = skin_px & ear_zone
ear_outline = dilate_mask(ear_skin, 5) & (~ear_skin) & ref_alpha & (R < 160) & ear_zone
nose_zone = (yy >= 556) & (yy <= 574) & (xx >= 503) & (xx <= 518) & ref_alpha

restore_interior = skin_px & (~eye_excl_r) & (~eye_excl_l) & (~mouth_excl) & (~bangs_excl)
restore_crisp = (jaw_outline | ear_skin | ear_outline | nose_zone) & (~eye_excl_r) & (~eye_excl_l) & (~mouth_excl)
face_restore_soft = np.maximum(soft_mask(restore_interior, radius=8.0), soft_mask(restore_crisp, radius=0.6))
face_restore_soft = np.where(ref_alpha & (~mouth_excl) & (~eye_excl_r) & (~eye_excl_l), face_restore_soft, 0.0)
face_restore_paint = base.copy()
face_restore_paint[:, :, 3] = face_restore_soft * 255.0

face_clean = composite_over(face_ref_matched, face_restore_paint)
face_valid = largest_components(face_clean[:, :, 3] > 20, min_pixels=80)
face_clean[:, :, 3] = np.where(face_valid, face_clean[:, :, 3], 0.0)
save_layer("face", face_clean)

# ---------------------------------------------------------------------------
# 3. BODY & NECK
# ---------------------------------------------------------------------------
body_back = alpha_level(np.array(body_back_img, dtype=np.float32), 0.40, 0.90)
body_visible_mask = (yy >= 650) & (~hair_color_clean) & ref_alpha & (body_back[:, :, 3] > 127)
body_paint = base.copy()
body_paint[:, :, 3] = np.where(body_visible_mask, A, 0.0)
body_fill = composite_over(body_back, body_paint)

body_layer = body_fill.copy()
body_layer[:690, :, 3] = 0.0
body_keep = largest_components(body_layer[:, :, 3] > 30, min_pixels=500)
body_layer[:, :, 3] = np.where(body_keep, body_layer[:, :, 3], 0.0)
save_layer("body", body_layer)

neck_layer = body_fill.copy()
neck_mask = (yy >= 650) & (yy < 690) & (xx >= 430) & (xx <= 590)
neck_layer[:, :, 3] = np.where(neck_mask, neck_layer[:, :, 3], 0.0)
save_layer("neck", neck_layer)

# ---------------------------------------------------------------------------
# 4. MOUTH CLOSE & MOUTH OPEN
# ---------------------------------------------------------------------------
mouth_mask = mask_ellipse(511, 607, 44, 14) & ref_alpha
skin_sample_rgb = face_clean[607, 511, :3]
diff_from_skin = np.linalg.norm(base[:, :, :3] - skin_sample_rgb[None, None, :], axis=2)
mouth_alpha_soft = np.clip((diff_from_skin - 8.0) / 18.0, 0.0, 1.0)
mouth_close = base.copy()
mouth_close[:, :, 3] = np.where(mouth_mask, mouth_alpha_soft * 255.0, 0.0)
save_layer("mouth", mouth_close)

mo_bbox = mouth_open_raw.getbbox()
mo_crop = mouth_open_raw.crop(mo_bbox).resize((74, 32), Image.Resampling.LANCZOS)
mo_canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
mo_canvas.alpha_composite(mo_crop, (475, 597))
save_layer("mouth-open", mo_canvas)


# ---------------------------------------------------------------------------
# 5. SEPARATED EYE ANATOMY (eyewhite, iris, upper eyelash arch, eyebrow)
# ---------------------------------------------------------------------------
def process_eye(side, x0, x1, icx, icy):
    roi = base[365:565, x0:x1]
    rr, gg, bb, aa = roi[:, :, 0], roi[:, :, 1], roi[:, :, 2], roi[:, :, 3]
    ry, rx = np.mgrid[365:565, x0:x1]
    skin_roi = face_clean[365:565, x0:x1, :3]
    fhair_roi = front_hair[365:565, x0:x1, 3] > 30

    # Iris
    iris_ell_dist = ((rx - icx) / 43.5) ** 2 + ((ry - icy) / 49.0) ** 2
    is_purple = (bb > gg + 12) & (rr < 245)
    is_dark_iris = (rr < 95) & (gg < 80) & (bb < 120)
    is_catchlight = (rr > 215) & (gg > 210) & (bb > 220) & (iris_ell_dist < 0.88)
    iris_core = (iris_ell_dist <= 1.0) & (is_purple | is_dark_iris | is_catchlight) & (~fhair_roi)
    iris_mask = dilate_mask(erode_mask(dilate_mask(iris_core, 5), 5), 3) & (iris_ell_dist <= 1.04) & (~fhair_roi)
    upper_lash_over_iris = (ry < icy - 33) & (rr < 70) & (gg < 55) & (bb < 60) & (rr >= bb - 4)
    iris_clean_mask = iris_mask & (~upper_lash_over_iris)

    iris_full = np.zeros((H, W, 4), dtype=np.float32)
    iris_roi = np.zeros_like(roi)
    iris_roi[:, :, :3] = roi[:, :, :3]
    iris_soft = soft_mask(iris_clean_mask, radius=0.8)
    iris_roi[:, :, 3] = np.where(iris_clean_mask | (iris_soft > 0.1), iris_soft * 255.0, 0.0)
    cap_mask = (iris_ell_dist <= 0.96) & (ry >= icy - 46) & (ry <= icy - 30) & (iris_roi[:, :, 3] < 220)
    iris_roi[cap_mask, 0] = 48.0
    iris_roi[cap_mask, 1] = 28.0
    iris_roi[cap_mask, 2] = 74.0
    iris_roi[cap_mask, 3] = 255.0
    iris_full[365:565, x0:x1] = iris_roi
    save_layer(f"iris-{side}", iris_full)

    # Eyewhite (sclera)
    is_sclera_px = (
        (aa > 200)
        & (~fhair_roi)
        & (ry >= 428)
        & (ry <= 544)
        & (bb > 175)
        & (gg > 170)
        & (rr > 175)
        & ((rr - bb) < 16)
    )
    eye_opening = largest_components(is_sclera_px | iris_clean_mask, min_pixels=800)
    eye_opening_solid = dilate_mask(erode_mask(dilate_mask(eye_opening, 7), 5), 3)
    sclera_full = np.zeros((H, W, 4), dtype=np.float32)
    sclera_roi = np.zeros_like(roi)
    top_y_col = np.full(x1 - x0, 565.0)
    for col in range(x1 - x0):
        col_ys = np.where(eye_opening_solid[:, col])[0]
        if len(col_ys):
            top_y_col[col] = col_ys.min() + 365.0
    depth_from_top = np.clip((ry - top_y_col[None, :]) / 26.0, 0.0, 1.0)
    sclera_roi[:, :, 0] = 222.0 + (255.0 - 222.0) * (depth_from_top ** 0.7)
    sclera_roi[:, :, 1] = 218.0 + (254.0 - 218.0) * (depth_from_top ** 0.7)
    sclera_roi[:, :, 2] = 234.0 + (255.0 - 234.0) * (depth_from_top ** 0.7)
    sclera_roi[:, :, 3] = soft_mask(eye_opening_solid, radius=0.9) * 255.0
    sclera_full[365:565, x0:x1] = sclera_roi
    save_layer(f"eyewhite-{side}", sclera_full)

    # Upper eyelash arch ONLY (y <= 480, tapered tips so PSD2Live deforms smoothly on blink)
    eye_zone_roi = (ry >= 424) & (ry <= 480) & (~fhair_roi)
    iris_ring_excl = ((((rx - icx) / 45.0) ** 2 + ((ry - icy) / 49.0) ** 2) <= 1.0) & (ry > icy - 26)
    inner_eye_excl = erode_mask(eye_opening, 5) | iris_ring_excl
    skin_luma = 0.299 * skin_roi[:, :, 0] + 0.587 * skin_roi[:, :, 1] + 0.114 * skin_roi[:, :, 2]
    pix_luma = 0.299 * rr + 0.587 * gg + 0.114 * bb
    darker_than_skin = skin_luma - pix_luma
    not_purple = bb <= rr + 10
    lash_cand = eye_zone_roi & (~inner_eye_excl) & not_purple & (darker_than_skin > 58.0) & (aa > 140)
    if side == "r":
        lash_cand &= (rx >= 298) & (rx <= 450)
    else:
        lash_cand &= (rx >= 570) & (rx <= 722)
    lash_cand &= dilate_mask(eye_opening, 25)
    lash_cand = largest_components(lash_cand, min_pixels=500)
    lash_alpha = np.clip((darker_than_skin - 50.0) / 52.0, 0.0, 1.0)
    lash_alpha = np.where(pix_luma < 105, 1.0, lash_alpha)
    tip_taper = np.clip((481.0 - ry) / 8.0, 0.0, 1.0)
    lash_alpha = np.where(lash_cand, lash_alpha * tip_taper, 0.0)

    lash_full = np.zeros((H, W, 4), dtype=np.float32)
    lash_roi = np.zeros_like(roi)
    t = np.clip(lash_alpha, 0.0, 1.0)[:, :, None]
    ink = np.array([34.0, 20.0, 18.0])[None, None, :]
    lash_roi[:, :, :3] = np.where(t > 0.85, roi[:, :, :3], ink * (1.0 - 0.3 * t) + roi[:, :, :3] * (0.3 * t))
    lash_roi[:, :, 3] = lash_alpha * 255.0
    lash_full[365:565, x0:x1] = lash_roi
    save_layer(f"eyelash-{side}", lash_full)

    # Independent eyebrow
    scale = 4
    brow_hi = Image.new("RGBA", (W * scale, H * scale), (0, 0, 0, 0))
    db = ImageDraw.Draw(brow_hi)
    if side == "r":
        pts = [(312, 397), (355, 393), (400, 398), (442, 412)]
    else:
        pts = [(708, 397), (665, 393), (620, 398), (578, 412)]
    for x, y, u in bezier(*pts, steps=120):
        rad = (0.7 + 2.4 * (np.sin(np.pi * u) ** 0.75)) * scale
        db.ellipse((x * scale - rad, y * scale - rad, x * scale + rad, y * scale + rad), fill=(36, 26, 30, 255))
    save_layer(f"eyebrow-{side}", brow_hi.resize((W, H), Image.Resampling.LANCZOS))


process_eye("r", 275, 470, 387.9, 480.3)
process_eye("l", 550, 745, 631.8, 479.8)

# Composite preview (PSD layer 0)
comp = Image.new("RGBA", (W, H), (0, 0, 0, 0))
for name in [
    "back-hair",
    "body",
    "neck",
    "face",
    "eyewhite-r",
    "eyewhite-l",
    "iris-r",
    "iris-l",
    "eyelash-r",
    "eyelash-l",
    "eyebrow-r",
    "eyebrow-l",
    "mouth",
    "front-hair",
]:
    comp.alpha_composite(Image.open(OUT_DIR / f"{name}.full.png").convert("RGBA"))
comp.save(ART_DIR / "composite-reference.png")
