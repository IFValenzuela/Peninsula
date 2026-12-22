"""Builds public/v/ from the downloaded originals.
usage: versions-assets-build.py <photos dir> <xray dir> <out dir>
Photos: cropped and graded slightly cool so they sit together. X-rays: clinic blue on white."""
import sys, numpy as np
from PIL import Image, ImageFilter
P, X, O = [d.rstrip('/') + '/' for d in sys.argv[1:4]]

# name: (left, top, right, bottom) as fractions of the original
CROPS = {
    'knee': (0, 0, 1, 1), 'band': (0, 0, 1, 1), 'backhands': (0, 0, 1, .86), 'brace': (0, 0, 1, 1),
    'consult': (.1, 0, 1, 1), 'couple': (.12, .1, 1, 1), 'hands': (0, 0, 1, 1), 'swim': (.1, 0, 1, 1),
    'path': (0, .18, 1, 1),
    'stairs': (0, 0, 1, 1), 'hold': (0, .1, 1, .95), 'docm': (.04, 0, .96, .92), 'docf': (.08, .0, .96, .8), 'surgeon': (0, .02, 1, .82),
}
for n, (l, t, r, b) in CROPS.items():
    im = Image.open(P + n + '.jpg').convert('RGB'); w, h = im.size
    if n == 'consult':                                    # another hospital's badge on the coat becomes plain cloth
        p = np.asarray(im).astype(np.float32).copy(); x0, y0, x1, y1 = 873, 762, 1041, 874
        q = p[y0:y1, x0:x1]; q[1:-1, 1:-1] = np.concatenate([q[0], q[-1]]).mean(0)
        for _ in range(9000):
            q[1:-1, 1:-1] = (q[:-2, 1:-1] + q[2:, 1:-1] + q[1:-1, :-2] + q[1:-1, 2:]) / 4
        q[1:-1, 1:-1] += np.random.default_rng(1).normal(0, 1.6, q[1:-1, 1:-1].shape[:2])[..., None]
        im = Image.fromarray(np.clip(p, 0, 255).astype(np.uint8))
    im = im.crop((int(l*w), int(t*h), int(r*w), int(b*h)))
    a = np.asarray(im).astype(np.float32)
    g = a @ np.array([.299, .587, .114], np.float32)
    a = g[..., None] + (a - g[..., None]) * .86          # a little less saturation
    a = a * np.array([.985, 1.0, 1.02], np.float32)       # a touch cooler
    if n == 'swim':                                       # the two far lane ropes to neutral; the swimmer is left alone
        warm = np.clip((a[..., 0] - a[..., 2]) / 60, 0, 1)[..., None] * (a[..., 0:1] > 150)
        warm[int(a.shape[0] * .24):] = 0
        a = a * (1 - warm) + (a[..., :1] * .93) * warm
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    for s in (800, 1600):
        k = im.resize((s, round(im.height * s / im.width)), Image.LANCZOS)
        k.save(f'{O}{n}-{s}.webp', quality=80, method=6)

STOPS = [(0, (255, 255, 255)), (.25, (232, 240, 248)), (.55, (140, 176, 208)), (.8, (63, 111, 150)), (1, (18, 48, 82))]
xs = np.array([s[0] for s in STOPS])
# crop fractions, then rectangles (fractions of the crop) where film markers are painted out
XR = {
    'foot': ('foot-dp', (.03, .012, .985, .985), [(.74, .015, .92, .075)]),
    'hip': ('hip', (.005, .01, .995, .99), []),
    'knee': ('knee-lat', (.01, .03, .985, .985), [(.1, .6, .24, .69)]),
    'knee-front': ('knee-ap', (.01, .012, .985, .985), [(.03, .44, .13, .52)]),
    'shoulder': ('shoulder', (.04, .02, .86, .72), []),
    'spine': ('spine', (.01, .01, .93, .955), [(0, .93, .08, 1), (.45, .97, .6, 1)]),
}
for n, (src, (l, t, r, b), marks) in XR.items():
    im = Image.open(f'{X}{src}.jpg').convert('L'); w, h = im.size
    im = im.crop((int(l*w), int(t*h), int(r*w), int(b*h))); W, H = im.size
    a = np.asarray(im).astype(np.float32).copy()
    for (x0, y0, x1, y1) in marks:
        x0, x1, y0, y1 = int(x0*W), int(x1*W), int(y0*H), int(y1*H)
        top, bot = a[max(0, y0-3):y0+1, x0:x1].mean(0), a[y1-1:y1+3, x0:x1].mean(0)
        k = np.linspace(0, 1, y1-y0)[:, None]
        a[y0:y1, x0:x1] = top*(1-k) + bot*k
    lo, hi = np.percentile(a, 3), np.percentile(a, 99.7)
    v = np.clip((a-lo)/(hi-lo), 0, 1)**1.15
    rgb = np.stack([np.interp(v, xs, [s[1][c] for s in STOPS]) for c in range(3)], -1).astype(np.uint8)
    im = Image.fromarray(rgb); s = min(1100, W) if n != 'spine' else 900
    im.resize((s, round(H*s/W)), Image.LANCZOS).save(f'{O}rx-{n}.webp', quality=84, method=6)
