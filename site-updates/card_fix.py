"""Remove the RR monogram from the save-the-date card and re-centre the lettering.

Usage: python card_fix.py <input.jpg> <output.jpg>
Needs only Pillow and numpy.
"""
import sys
import numpy as np
from PIL import Image

SRC, DST = sys.argv[1], sys.argv[2]
DY = 120          # how far the lettering moves up (pixels, at 941 px card width)
RR_BOTTOM = 278   # everything above this row in the lettering is the RR monogram

img = np.asarray(Image.open(SRC).convert("RGB")).astype(np.float64)
H, W, _ = img.shape


def box(a, r):
    """Box blur (2D, separable) using cumulative sums; edges handled by clamping."""
    if r <= 0:
        return a.copy()
    def blur1(x, axis):
        n = x.shape[axis]
        pad = [(0, 0)] * x.ndim
        pad[axis] = (r + 1, r)
        xp = np.pad(x, pad, mode="edge")
        c = np.cumsum(xp, axis=axis)
        hi = np.take(c, np.arange(2 * r + 1, 2 * r + 1 + n), axis=axis)
        lo = np.take(c, np.arange(0, n), axis=axis)
        return (hi - lo) / (2 * r + 1)
    return blur1(blur1(a, 0), 1)


def blur(a, r):
    return box(box(a, r), r)


def dilate(m, r):
    return box(m.astype(np.float64), r) > 1e-9


def fill(img, hole, radii=(6, 14, 30, 60)):
    """Fill hole pixels from surrounding good pixels (normalised convolution)."""
    good = (~hole).astype(np.float64)
    out = img.copy()
    todo = hole.copy()
    for r in radii:
        w = blur(good, r)
        est = np.stack([blur(img[..., c] * good, r) for c in range(3)], -1) / np.maximum(w, 1e-9)[..., None]
        ok = todo & (w > 0.02)
        out[ok] = est[ok]
        todo &= ~ok
    return out


# Region that holds the lettering (keeps the beach illustration out of it).
yy, xx = np.mgrid[0:H, 0:W]
region = (yy >= 40) & (yy <= 935) & (xx >= 50) & (xx <= W - 50)
region &= ~((yy > 880) & ((xx < 280) | (xx > 660)))

L = img.mean(2)

# Pass 1: rough mask from a heavily blurred background.
bg0 = blur(img, 22)
d0 = np.linalg.norm(img - bg0, axis=2)
mask = region & (d0 > 26) & (L < bg0.mean(2) - 6)
mask = dilate(mask, 4) & region

# Pass 2: better background, refined mask.
bg = fill(img, mask)
d = np.linalg.norm(img - bg, axis=2)
mask = region & (d > 12) & (L < bg.mean(2) - 3)
mask = dilate(mask, 3) & region
bg = fill(img, mask)

# Paper grain for the filled area, measured from clean sky.
hp = img - blur(img, 3)
clean = region & ~dilate(mask, 6)
grain_sd = hp[clean].std(axis=0)
rng = np.random.default_rng(11)
grain = rng.normal(0.0, 1.0, (H, W, 1)) * grain_sd[None, None, :]
grain = grain - blur(grain[..., 0], 1)[..., None] * 0.0
plain = img.copy()
plain[mask] = bg[mask] + grain[mask]

# Text layer: ink colour and alpha relative to the clean background.
diff = bg - img
dist = np.linalg.norm(diff, axis=2)
core = (mask & (dist > 55)).astype(np.float64)
ink = img.copy()
todo = mask.copy()
for r in (2, 5, 10, 20):
    w = blur(core, r)
    est = np.stack([blur(img[..., c] * core, r) for c in range(3)], -1) / np.maximum(w, 1e-9)[..., None]
    ok = todo & (w > 0.01)
    ink[ok] = est[ok]
    todo &= ~ok
v = bg - ink
alpha = np.clip((diff * v).sum(2) / np.maximum((v * v).sum(2), 1.0), 0.0, 1.0)
alpha[~mask] = 0.0
alpha[yy < RR_BOTTOM] = 0.0  # drop the RR monogram

# Move the lettering up by DY and composite it onto the clean sky.
a_s = np.zeros_like(alpha)
i_s = np.zeros_like(ink)
a_s[: H - DY] = alpha[DY:]
i_s[: H - DY] = ink[DY:]
out = plain * (1 - a_s[..., None]) + i_s * a_s[..., None]

Image.fromarray(np.clip(np.rint(out), 0, 255).astype(np.uint8)).save(DST, quality=93)
