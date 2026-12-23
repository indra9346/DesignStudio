# Writes app/patterns.css. Run: python scripts/patterns.py
# Five repeating drawings, each in three soft colours so text on top stays easy to read.
import math
from urllib.parse import quote

BLUE, ORANGE, GREEN, RED, GOLD = '#94affa', '#ffb163', '#79ca9b', '#f79a8e', '#ecbd3f'


def svg(w, h, body, sw=2):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><g fill="none" stroke-width="{sw}" stroke-linejoin="miter">{body}</g></svg>'
    return "url(\"data:image/svg+xml," + quote(s, safe="/:=' ").replace('%22', "'") + '")'


def p(d, c, extra=''):
    return f'<path d="{d}" stroke="{c}" {extra}/>'


def fill(d, c, o=1):
    return f'<path d="{d}" fill="{c}" fill-opacity="{o}"/>'


# 1. Floor plan: interlocking rooms, like the logo
plan = svg(144, 144,
           fill('M12 12H48V60H12Z', ORANGE, .45) + fill('M84 84H132V108H84Z', GREEN, .5) + fill('M84 12H108V36H84Z', GOLD, .55) + fill('M12 108H36V132H12Z', RED, .5)
           + p('M0 72H60V0M12 12H48V60H12ZM60 24H72M72 0V48H144M84 12H108V36H84ZM120 0V48M72 144V84H0M12 96H60V144M12 108H36V132H12ZM72 72H144M84 84H132V108H84ZM84 120V144M84 120H144M108 120V144M72 48V60', BLUE), 3)


# 2. Jaali: a pierced stone screen of eight-point stars
def star(cx, cy, r, k=.54):
    pts = []
    for i in range(16):
        a = math.pi * i / 8 - math.pi / 2
        q = r if i % 2 == 0 else r * k * 1.36
        pts.append(f'{cx + q * math.cos(a):.1f} {cy + q * math.sin(a):.1f}')
    return 'M' + 'L'.join(pts) + 'Z'


jaali = svg(112, 112,
            fill(star(56, 56, 30), GOLD, .5) + fill('M56 48L64 56L56 64L48 56Z', RED, .9)
            + ''.join(fill(f'M{x} {y - 11}L{x + 11} {y}L{x} {y + 11}L{x - 11} {y}Z', BLUE, .6) for x, y in ((0, 0), (112, 0), (0, 112), (112, 112)))
            + p(star(56, 56, 42), ORANGE) + p(star(56, 56, 30), ORANGE)
            + p('M56 0V14M56 98V112M0 56H14M98 56H112M0 0L26 26M112 0L86 26M0 112L26 86M112 112L86 86', ORANGE), 2.4)

# 3. Courtyard: overlapping leaves with veins
leaf = 'M{x} {y}C{a} {b} {a} {c} {x} {d}C{e} {c} {e} {b} {x} {y}Z'


def lf(x, y, w=24, h=60):
    return leaf.format(x=x, y=y, a=x + w, b=y + h * .3, c=y + h * .7, d=y + h, e=x - w)


courtyard = svg(96, 120,
                fill(lf(24, 0), GREEN, .5) + fill(lf(72, 60), GOLD, .5) + fill(lf(72, 0), BLUE, .32) + fill(lf(24, 60), ORANGE, .36)
                + ''.join(p(lf(x, y), GREEN) + p(f'M{x} {y + 8}V{y + 60}M{x} {y + 26}L{x + 9} {y + 17}M{x} {y + 26}L{x - 9} {y + 17}M{x} {y + 41}L{x + 10} {y + 31}M{x} {y + 41}L{x - 10} {y + 31}', GREEN) for x in (24, 72) for y in (0, 60)), 2)

# 4. Roof tiles: folded chevrons
roof = svg(96, 96,
           fill('M0 24L24 0L48 24V48L24 24L0 48Z', RED, .42) + fill('M48 24L72 0L96 24V48L72 24L48 48Z', ORANGE, .42) + fill('M0 72L24 48L48 72V96L24 72L0 96Z', GOLD, .42) + fill('M48 72L72 48L96 72V96L72 72L48 96Z', BLUE, .36)
           + p('M0 24L24 0L48 24L72 0L96 24M0 48L24 24L48 48L72 24L96 48M0 72L24 48L48 72L72 48L96 72M0 96L24 72L48 96L72 72L96 96M0 0V96M48 0V96M24 0V96M72 0V96', RED), 2)

# 5. Kolam: one line looping around a grid of dots
kolam = svg(120, 120,
            ''.join(f'<circle cx="{x}" cy="{y}" r="4.500" fill="{c}"/>' for x, y, c in ((60, 60, RED), (60, 24, BLUE), (60, 96, BLUE), (24, 60, GREEN), (96, 60, GREEN), (0, 0, ORANGE), (120, 0, ORANGE), (0, 120, ORANGE), (120, 120, ORANGE)))
            + p('M60 6C76 6 78 24 69 36L36 69C24 78 6 76 6 60C6 44 24 42 36 51L69 84C78 96 76 114 60 114C44 114 42 96 51 84L84 51C96 42 114 44 114 60C114 76 96 78 84 69L51 36C42 24 44 6 60 6Z', GOLD)
            + p('M0 22C14 22 22 14 22 0M98 0C98 14 106 22 120 22M120 98C106 98 98 106 98 120M22 120C22 106 14 98 0 98', ORANGE), 3)

css = f'''/* Made by scripts/patterns.py. Edit that file, not this one. */
:root {{
  --p-plan: {plan};
  --p-jaali: {jaali};
  --p-leaf: {courtyard};
  --p-roof: {roof};
  --p-kolam: {kolam};
  --pat: var(--p-plan);
}}
'''
open('app/patterns.css', 'w', encoding='utf8', newline='\n').write(css)
print(len(css), 'bytes')
