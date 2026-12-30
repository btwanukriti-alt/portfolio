"""Corrects the sample data on the exported Alzyon screens (public/case-studies/alzyon/final).

The Figma frames repeat one value everywhere, so the regime odds add up to 115% and every strategy
has the same result. This rewrites those numbers in the exports so each screen agrees with itself.
Run once, on the untouched exports: python3 patch_data.py <folder with geist-sans/ and geist-mono/> <final folder>
Needs Pillow and numpy.
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

FONTS, OUT = sys.argv[1], sys.argv[2]
INTER = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'  # Geist has no bitcoin sign
S = 4  # text is drawn at 4x, then scaled down


def font(w, size):
    kind = 'geist-mono/GeistMono' if w.startswith('m') else 'geist-sans/Geist'
    return ImageFont.truetype(f'{FONTS}/{kind}-{w.lstrip("m")}.ttf', size)


class Screen:
    def __init__(self, name):
        self.path = f'{OUT}/{name}.webp'
        self.a = np.asarray(Image.open(self.path).convert('RGB')).astype(float)

    def clean(self, box):
        """The box without its text: each row blends from its left edge to its right edge."""
        x0, y0, x1, y1 = box
        l, r = self.a[y0:y1, x0][:, None], self.a[y0:y1, x1 - 1][:, None]
        t = np.linspace(0, 1, x1 - x0)[None, :, None]
        return l * (1 - t) + r * t

    def text(self, box, old, new, w='Medium', align='l', color=None):
        """Replaces old with new. Size, baseline and colour are measured from the old text."""
        x0, y0, x1, y1 = box
        bg = self.clean(box)
        diff = np.abs(self.a[y0:y1, x0:x1] - bg).max(2)
        peak = diff.max()
        ys, xs = np.where(diff > peak * 0.35)
        gx0, gx1, gy1 = x0 + xs.min(), x0 + xs.max() + 1, y0 + ys.max() + 1
        col = color or tuple(np.median(self.a[y0:y1, x0:x1][diff > peak * 0.9], axis=0))
        size = min(range(6 * S, 34 * S), key=lambda s: abs((lambda b: b[2] - b[0])(font(w, s).getbbox(old)) / S - (gx1 - gx0)))
        f = font(w, size)
        ob, nb = f.getbbox(old, anchor='ls'), f.getbbox(new, anchor='ls')
        base = gy1 - ob[3] / S
        left = gx0 - nb[0] / S if align == 'l' else gx1 - nb[2] / S
        self.a[y0:y1, x0:x1] = bg
        h, wd = self.a.shape[:2]
        # Draw on a strip around the text, wide enough for a longer string.
        sx, sy, ex, ey = max(0, int(left) - 4), max(0, y0 - 6), min(wd, int(left + nb[2] / S) + 6), min(h, y1 + 6)
        m = Image.new('L', ((ex - sx) * S, (ey - sy) * S))
        ImageDraw.Draw(m).text(((left - sx) * S, (base - sy) * S), new, font=f, fill=255, anchor='ls')
        k = np.asarray(m.resize((ex - sx, ey - sy), Image.LANCZOS)).astype(float)[..., None] / 255
        self.a[sy:ey, sx:ex] = self.a[sy:ey, sx:ex] * (1 - k) + np.array(col) * k

    def disc(self, cx, cy, r, col, glyph=None):
        n = int(r * 2 + 4)
        m, g = Image.new('L', (n * S, n * S)), Image.new('L', (n * S, n * S))
        c = n * S / 2
        ImageDraw.Draw(m).ellipse([c - r * S, c - r * S, c + r * S, c + r * S], fill=255)
        if glyph:
            ImageDraw.Draw(g).text((c, c), glyph, font=ImageFont.truetype(INTER, int(r * 1.35 * S)), fill=255, anchor='mm')
        x, y = int(cx - n / 2), int(cy - n / 2)
        for mask, colour in ((m, col), (g, (255, 255, 255))):
            k = np.asarray(mask.resize((n, n), Image.LANCZOS)).astype(float)[..., None] / 255
            self.a[y:y + n, x:x + n] = self.a[y:y + n, x:x + n] * (1 - k) + np.array(colour) * k

    def image(self):
        return Image.fromarray(self.a.clip(0, 255).round().astype('uint8'))

    def save(self):
        self.image().save(self.path, quality=92, method=6)


GREEN, RED = (74, 222, 160), (240, 90, 110)

# Trading terminal: the chart's price axis is Bitcoin's, so the header and cards are too.
t = Screen('a01-terminal')
t.disc(129, 129, 17, (247, 147, 26), '₿')
t.text((152, 114, 289, 144), 'ETHUSDC', 'BTCUSDC', 'SemiBold')
t.text((353, 106, 466, 133), '62,956.8', '116,280.6', 'SemiBold')
t.text((353, 137, 464, 154), '-3,748.0  -5.61%', '+2,436.4  +2.14%', 'Regular')
t.text((787, 131, 851, 146), '67,448.0', '117,420.0', align='r')
t.text((875, 131, 939, 146), '61,344.8', '111,060.4', align='r')
t.text((964, 131, 1025, 146), '61,344.8', '53,036.9', align='r')
t.text((826, 288, 915, 304), 'Breakout: 40%', 'Sideways: 55%', 'Medium')
for x, new in ((213, '116,104.2'), (293, '116,342.8'), (373, '116,061.5'), (453, '116,280.6')):
    t.text((x, 244, x + 60, 260), '61,238.40', new, 'mRegular')
t.text((225, 269, 340, 285), '61,200.00-61,250.0', '116,250.0-116,300.0', 'mRegular')
t.disc(1075, 136, 15, (247, 147, 26), '₿')
t.text((1099, 121, 1140, 140), 'ETH', 'BTC', 'SemiBold')
t.text((1099, 141, 1209, 155), 'Ethereum / US Dollars', 'Bitcoin / US Dollars', 'Regular')
for y, new in ((182, '116,280.60'), (206, '116,274.15'), (230, '98,412.50')):
    t.text((1328, y, 1394, y + 16), '60,553.20', new, 'Regular', 'r')
t.text((1093, 467, 1178, 484), 'Breakout:35%', 'Breakout: 10%', 'Regular')
t.text((1200, 467, 1271, 484), 'Volatile.13%', 'Volatile: 15%', 'Regular')
t.text((1288, 467, 1367, 484), 'Reversal:12%', 'Reversal: 20%', 'Regular')
for y, price, move in ((560, '$116,280', '+2.14%'), (584, '$1.00', '+0.01%'), (608, '$0.48', '+0.52%'), (632, '$24.60', '-1.18%')):
    t.text((1223, y, 1264, y + 17), '$0.48', price)
    t.text((1341, y + 2, 1391, y + 18), '+0.52%', move, 'mRegular', 'r', RED if move[0] == '-' else None)
t.text((1062, 738, 1087, 753), 'Size', 'Price', 'Regular')
t.text((1145, 738, 1176, 753), 'Value', 'Size', 'Regular')
t.text((1259, 738, 1290, 753), 'Price', 'Value', 'Regular')
rows = (('116,280.6', '0.352', '$40.9K', '19:15:44'), ('116,279.4', '0.118', '$13.7K', '19:15:43'), ('116,281.0', '0.540', '$62.8K', '19:15:41'),
        ('116,278.8', '0.076', '$8.8K', '19:15:40'), ('116,277.5', '0.214', '$24.9K', '19:15:38'))
for i, (p, q, v, clock) in enumerate(rows):
    y = 755 + i * 24
    t.text((1063, y, 1132, y + 17), '63,913.10', p, 'mRegular')
    t.text((1142, y, 1182, y + 17), '0.352', q, 'mRegular')
    t.text((1269, y, 1318, y + 17), '$22.5K', v, 'mMedium', 'r')
    t.text((1325, y, 1388, y + 17), '19:15:44', clock, 'mRegular')
t.save()
t.image().crop((560, 96, 1412, 505)).save(f'{OUT}/d1-regime.webp', quality=92, method=6)

# Strategy card: spelling.
k = Screen('a04-build')
k.text((530, 302, 645, 323), 'Compiled Startegy', 'Compiled Strategy', 'Regular')
k.save()
k.image().crop((488, 205, 1390, 715)).save(f'{OUT}/d2-card.webp', quality=92, method=6)

# Backtest: the four regimes add up to the totals above them (41.3% return, 146 trades, 58.4% win rate).
b = Screen('a05-backtest')
b.text((1184, 203, 1234, 216), 'SHARPEE', 'SHARPE', 'Regular')
b.text((506, 273, 553, 286), 'SORTIND', 'SORTINO', 'Regular')
b.text((507, 528, 563, 542), 'Breakdown', 'Drawdown', 'Regular')
for i, (sharpe, ret, wr, n) in enumerate((('0.62', '+4.1%', '51%', '38'), ('2.90', '+28.6%', '67%', '64'), ('1.10', '+9.8%', '57%', '28'), ('-0.40', '-1.2%', '44%', '16'))):
    x = round(i * 217.5)
    b.text((518 + x, 699, 562 + x, 719), '0.62', sharpe, 'Medium')
    b.text((518 + x, 738, 553 + x, 753), '+4.1%', ret, 'Regular')
    b.text((571 + x, 738, 605 + x, 753), '+51%', wr, 'Regular')
    b.text((624 + x, 738, 644 + x, 753), '38', n, 'Regular')
b.save()
b.image().crop((488, 632, 1390, 764)).save(f'{OUT}/d4-split.webp', quality=92, method=6)

# Compare: each strategy leads on the measure that is highlighted, and keeps its chart colour.
c = Screen('a07-compare')
c.text((1027, 247, 1069, 260), 'MAX DO', 'MAX DD', 'Regular')
table = (('2.14', '+41.2%', '-12.6%', '58.4%', '1.74'), ('1.86', '+33.7%', '-8.9%', '56.1%', '1.68'), ('1.72', '+28.4%', '-11.2%', '63.0%', '1.61'), ('1.94', '+36.5%', '-14.8%', '52.7%', '1.92'))
for i, row in enumerate(table):
    y = 278 + i * 38
    for (x0, x1, old), new in zip(((840, 868, '2.14'), (933, 978, '+41.2%'), (1035, 1076, '-12.6%'), (1136, 1175, '58.4%'), (1355, 1381, '1.74')), row):
        if new != old:
            c.text((x0, y, x1, y + 18), old, new)
c.disc(523, 325, 4.5, (112, 170, 250))
c.disc(523, 363, 4.5, (52, 84, 205))
c.save()

# Library: win rates differ, and the filter uses the same regime name as the tags.
l = Screen('a06-library')
l.text((776, 203, 854, 222), 'Breakdown', 'Breakout')
l.text((825, 425, 866, 438), 'MAX DO', 'MAX DD', 'Regular')
rates = ('58%', '56%', '61%', '63%', '55%', '53%', '52%', '60%', '57%')
for i, rate in enumerate(rates):
    x, y = (733, 1035, 1337)[i % 3], (341, 563, 767)[i // 3]
    if rate != '58%':
        l.text((x, y, x + 38, y + 18), '58%', rate)
l.save()

# Alerts: spelling, and Ethereum thresholds near the price shown beside them.
e = Screen('a11-alerts')
e.text((1311, 30, 1405, 50), 'Morning Breif', 'Morning Brief')
e.text((881, 234, 933, 249), 'TRIGGEER', 'TRIGGER', 'Regular')
e.text((237, 674, 310, 692), 'Condition 2', 'Condition 3', 'Regular')
e.text((843, 541, 909, 561), '$70,000', '$1,500')
e.text((845, 601, 911, 621), '$70,000', '$1,600')
e.text((848, 661, 913, 681), '$70,000', '$1,520')
e.save()
