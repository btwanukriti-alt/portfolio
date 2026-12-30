"""Extra frames for the Alzyon walkthroughs, put together from the exported screens.

p1-build-empty: the Build screen before anything is typed (Build header and tabs, empty body from Research).
p2-overnight-running, p3-overnight-results: the two cropped exports placed back in the full 1440 x 900 screen.
Run after patch_data.py: python3 play_frames.py <folder with geist-sans/> <final folder>
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

FONTS, OUT = sys.argv[1], sys.argv[2]
S = 4


def load(n):
    return Image.open(f'{OUT}/{n}.webp').convert('RGB')


def blend(base, over, box, src=None, fade=24):
    """Pastes over's box on base with soft edges, so two gradients meet without a line."""
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    m = np.minimum.outer(np.minimum(np.arange(h), np.arange(h)[::-1]), np.full(w, 10**6))
    m = np.minimum(m, np.minimum(np.arange(w), np.arange(w)[::-1])[None, :])
    mask = Image.fromarray((np.clip(m / fade, 0, 1) * 255).astype('uint8'))
    sx, sy = src or (x0, y0)
    base.paste(over.crop((sx, sy, sx + w, sy + h)), (x0, y0), mask)


def text(im, box, words, size, color, w='Medium'):
    x0, y0, x1, y1 = box
    a = np.asarray(im).astype(float)
    t = np.linspace(0, 1, x1 - x0)[None, :, None]
    a[y0:y1, x0:x1] = a[y0:y1, x0][:, None] * (1 - t) + a[y0:y1, x1 - 1][:, None] * t
    im.paste(Image.fromarray(a.round().astype('uint8')))
    m = Image.new('L', ((x1 - x0) * S, (y1 - y0) * S))
    ImageDraw.Draw(m).text((0, m.height / 2), words, font=ImageFont.truetype(f'{FONTS}/geist-sans/Geist-{w}.ttf', int(size * S)), fill=255, anchor='lm')
    im.paste(Image.new('RGB', (x1 - x0, y1 - y0), color), (x0, y0), m.resize((x1 - x0, y1 - y0), Image.LANCZOS))


def save(im, n):
    im.crop((0, 0, 1440, 900)).save(f'{OUT}/{n}.webp', quality=90, method=6)


empty = load('a02a-research-empty')

b = load('a04-build')
blend(b, empty, (442, 196, 1404, 762))
b.paste(empty.crop((1344, 817, 1378, 850)), (1344, 816))
save(b, 'p1-build-empty')

# Full-screen versions of the running and results states.
base = load('a08-overnight-setup')
blend(base, empty, (442, 88, 1436, 350), (442, 196))
blend(base, empty, (442, 300, 1436, 735))

run = base.copy()
src = load('a09-overnight-running')
text(src, (30, 124, 260, 148), 'BTC, ETH, SOL, XRP, BNB', 14, (235, 240, 255), 'Regular')
text(src, (278, 292, 360, 311), 'Intra-day', 14, (235, 240, 255))
blend(run, src, (479, 99, 1393, 504), (8, 0), 8)
# The export stops inside the card, so its lower edge is closed here.
card = src.crop((0, 396, 930, 397)).resize((930, 34))
m = Image.new('L', (930 * S, 60 * S))
ImageDraw.Draw(m).rounded_rectangle((22 * S, 0, 914 * S, 56 * S), 18 * S, fill=255)
run.paste(card, (471, 494), m.crop((0, 22 * S, 930 * S, 56 * S)).resize((930, 34), Image.LANCZOS))
e = Image.new('L', (930 * S, 60 * S))
ImageDraw.Draw(e).rounded_rectangle((22 * S, 0, 914 * S, 56 * S), 18 * S, outline=255, width=S)
run.paste(Image.new('RGB', (930, 34), (38, 48, 96)), (471, 494), e.crop((0, 22 * S, 930 * S, 56 * S)).resize((930, 34), Image.LANCZOS))
save(run, 'p2-overnight-running')

res = base.copy()
blend(res, load('a10-overnight-results'), (477, 100, 1389, 515), (8, 0), 3)
save(res, 'p3-overnight-results')
