#!/usr/bin/env python3
"""
Sync Google Sheets content into static HTML files (work.html, art.html)
so the site loads instantly with 0ms buffering while using Google Sheets as CMS.

Automatically maps `.gif` media paths to `.mp4` <video> tags when an optimized
`.mp4` exists under `public/`.

Usage:
    python3 scripts/sync_sheets.py          # syncs work + art
    python3 scripts/sync_sheets.py work     # syncs work only
    python3 scripts/sync_sheets.py art      # syncs art only
"""

import csv
import html
import os
import re
import subprocess
import sys

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_DIR = os.path.join(BASE_DIR, 'public')
WORK_HTML = os.path.join(BASE_DIR, 'work.html')
ART_HTML = os.path.join(BASE_DIR, 'art.html')

GOOGLE_SHEET_ID = '1_cWMuByNoaVtMNV8bSlZ0D_cg0EerDHAvXv5Ly07U8A'
WORK_GID = '653353633'
ART_GID = '960020960'


def fetch_csv(gid):
    url = f'https://docs.google.com/spreadsheets/d/{GOOGLE_SHEET_ID}/export?format=csv&gid={gid}'
    try:
        res = subprocess.run(
            ['curl', '-sL', url],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            check=True,
        )
        return res.stdout
    except Exception as e:
        print(f'Error fetching sheet gid={gid}: {e}')
        return ''


def slugify(text):
    return re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')


def format_markdown_inline(text):
    if not text:
        return ''
    h = html.escape(text)
    h = re.sub(r'\*\*(.*?)\*\*', r'<strong>\1</strong>', h)
    h = re.sub(r'\*(.*?)\*', r'<em>\1</em>', h)
    h = re.sub(
        r'\[([^\]]+)\]\((https?://[^\s\)]+)\)',
        r'<a href="\2" target="_blank" rel="noopener noreferrer">\1</a>',
        h,
    )
    return h


def format_markdown(text):
    if not text:
        return ''
    h = format_markdown_inline(text)
    paragraphs = [p.strip() for p in re.split(r'\n\s*\n', h) if p.strip()]
    if len(paragraphs) > 1:
        return '\n'.join(f'                <p>{p.replace(chr(10), "<br />")}</p>' for p in paragraphs)
    return f'                <p>{h.replace(chr(10), "<br />")}</p>'


def parse_links(raw):
    if not raw:
        return []
    items = [s.strip() for s in re.split(r'[\n|]', raw) if s.strip()]
    links = []
    for item in items:
        multi_matches = list(re.finditer(r'([a-zA-Z0-9\s!]+):\s*(https?://[^\s]+)', item))
        if len(multi_matches) > 1:
            for m in multi_matches:
                links.append({'label': m.group(1).strip(), 'url': m.group(2).strip()})
            continue
        md_match = re.match(r'\[([^\]]+)\]\((https?://[^\s\)]+)\)', item)
        if md_match:
            links.append({'label': md_match.group(1), 'url': md_match.group(2)})
            continue
        colon_match = re.match(r'^([^:]+):\s*(https?://.+)$', item)
        if colon_match:
            links.append({'label': colon_match.group(1).strip(), 'url': colon_match.group(2).strip()})
            continue
        url_match = re.search(r'https?://[^\s]+', item)
        if url_match:
            links.append({'label': 'Open Link', 'url': url_match.group(0)})
    return links


def parse_images(raw):
    if not raw:
        return []
    return [s.strip() for s in re.split(r'[,\n]', raw) if s.strip()]


def resolve_media_path(src):
    """Map .gif paths to optimized .mp4 when present in public/."""
    clean = src.lstrip('/')
    if clean.lower().endswith('.gif'):
        mp4_rel = clean[:-4] + '.mp4'
        if os.path.exists(os.path.join(PUBLIC_DIR, mp4_rel)):
            return mp4_rel, True
    if clean.lower().endswith(('.mp4', '.webm')):
        return clean, True
    return clean, False


def render_work_media(src, alt_escaped):
    resolved, is_video = resolve_media_path(src)
    if is_video:
        return (
            f'                <div class="media-container">\n'
            f'                  <video class="project-img" src="{resolved}" autoplay loop muted playsinline '
            f'preload="metadata" aria-label="{alt_escaped}"></video>\n'
            f'                </div>'
        )
    return (
        f'                <div class="media-container">\n'
        f'                  <img class="project-img" src="{resolved}" alt="{alt_escaped}" '
        f'loading="lazy" decoding="async" />\n'
        f'                </div>'
    )


def sync_work():
    print("Fetching 'work' tab from Google Sheets...")
    csv_text = fetch_csv(WORK_GID)
    if not csv_text:
        print('Failed to fetch work CSV.')
        return

    rows = list(csv.reader(csv_text.splitlines()))
    if not rows:
        print('Empty work CSV.')
        return

    projects = []
    for r in rows[1:]:
        if not any(r):
            continue
        title = r[0].strip() if len(r) > 0 else ''
        if not title:
            continue
        projects.append({
            'title': title,
            'category': r[1].strip() if len(r) > 1 else '',
            'year': r[2].strip() if len(r) > 2 else '',
            'description': r[3].strip() if len(r) > 3 else '',
            'images': parse_images(r[4].strip() if len(r) > 4 else ''),
            'links': parse_links(r[5].strip() if len(r) > 5 else ''),
            'mediaLayout': r[6].strip() if len(r) > 6 else '',
        })

    print(f'Parsed {len(projects)} work projects.')

    toc_lines = []
    for idx, p in enumerate(projects):
        num = idx + 1
        slug = slugify(p['title'])
        active = ' is-active' if idx == 0 else ''
        toc_lines.append(
            f'              <li><a href="#{slug}" class="toc-link{active}">'
            f'<span class="toc-num">{num}.</span> '
            f'<span class="toc-title">{html.escape(p["title"])}</span></a></li>'
        )
    toc_html = '\n'.join(toc_lines)

    cards_html = []
    for idx, p in enumerate(projects):
        num = idx + 1
        slug = slugify(p['title'])
        layout = (p['mediaLayout'] or '').lower().strip()
        if layout in ['stacked', 'stack', 'vertical']:
            grid_class = 'project-media-grid stacked'
        elif layout in ['grid', 'side by side', 'horizontal', 'grid-2']:
            grid_class = 'project-media-grid grid-2' if len(p['images']) == 2 else 'project-media-grid'
        elif len(p['images']) <= 1:
            grid_class = 'project-media-grid single-item'
        else:
            grid_class = 'project-media-grid grid-2' if len(p['images']) == 2 else 'project-media-grid'

        alt_escaped = html.escape(p['title'])
        media_html = '\n'.join(render_work_media(img, alt_escaped) for img in p['images'])

        links_html = ''
        if p['links']:
            links_html = '              <div class="project-action-links">\n'
            for link in p['links']:
                links_html += (
                    f'                <a href="{link["url"]}" target="_blank" '
                    f'rel="noopener noreferrer" class="project-action-btn">\n'
                    f'                  {html.escape(link["label"])} &rarr;\n'
                    f'                </a>\n'
                )
            links_html += '              </div>'

        meta_pill = ''
        cat_span = f'<span class="project-category">{html.escape(p["category"])}</span>' if p['category'] else ''
        yr_span = f'<span class="project-year">{html.escape(p["year"])}</span>' if p['year'] else ''
        if cat_span or yr_span:
            meta_pill = f'''            <div class="project-meta-pill">
              {cat_span}
              {yr_span}
            </div>'''

        links_block = f'\n{links_html}' if links_html else ''

        card = f'''        <!-- {num}. {p['title']} -->
        <article class="project-card" id="{slug}">
          <div class="project-header-row">
            <h2 class="project-main-title">{alt_escaped}</h2>
{meta_pill}
          </div>
          <div class="project-body-row">
            <div class="project-info-col">
              <div class="project-description">
{format_markdown(p['description'])}
              </div>{links_block}
            </div>
            <div class="project-media-col">
              <div class="{grid_class}">
{media_html}
              </div>
            </div>
          </div>
        </article>'''
        cards_html.append(card)

    feed_html = '\n\n'.join(cards_html)

    with open(WORK_HTML, 'r', encoding='utf-8') as f:
        content = f.read()

    content = re.sub(
        r'(<ul class="toc-list">)([\s\S]*?)(</ul>)',
        f'\\1\n{toc_html}\n            \\3',
        content,
    )
    content = re.sub(
        r'(<main class="project-feed">)([\s\S]*?)(</main>)',
        f'\\1\n\n{feed_html}\n\n      \\3',
        content,
    )

    with open(WORK_HTML, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f'Successfully updated {WORK_HTML} with {len(projects)} projects!')


def sync_art():
    print("Fetching 'art' tab from Google Sheets...")
    csv_text = fetch_csv(ART_GID)
    if not csv_text:
        print('Failed to fetch art CSV.')
        return

    rows = list(csv.reader(csv_text.splitlines()))
    if not rows:
        print('Empty art CSV.')
        return

    projects = []
    for r in rows[1:]:
        if not any(r):
            continue
        title = r[0].strip() if len(r) > 0 else ''
        if not title:
            continue
        projects.append({
            'title': title,
            'category': r[1].strip() if len(r) > 1 else '',
            'year': r[2].strip() if len(r) > 2 else '',
            'description': r[3].strip() if len(r) > 3 else '',
            'images': parse_images(r[4].strip() if len(r) > 4 else ''),
            'links': parse_links(r[5].strip() if len(r) > 5 else ''),
        })

    print(f'Parsed {len(projects)} art projects.')

    rows_html = []
    for idx, p in enumerate(projects):
        num = idx + 1
        slug = slugify(p['title'])
        preview_img = p['images'][0] if p['images'] else ''
        raw_paras = [para.strip() for para in re.split(r'\n\s*\n', p['description']) if para.strip()]
        first_para = format_markdown_inline(raw_paras[0]) if raw_paras else ''
        rest_paras = '\n'.join(f'                      <p>{format_markdown_inline(para)}</p>' for para in raw_paras[1:])

        links_html = '\n'.join(
            f'                    <a href="{l["url"]}" class="details-link" target="_blank" rel="noopener noreferrer">{html.escape(l["label"])}</a>'
            for l in p['links']
        )
        imgs_html = '\n'.join(
            f'                    <img src="{img}" alt="{html.escape(p["title"])}" loading="lazy" decoding="async" />'
            for img in p['images']
        )

        desc_block = f'                    <div class="details-description">{first_para}</div>' if first_para else ''
        body_block = f'\n                    <div class="details-body">\n{rest_paras}\n                    </div>' if rest_paras else ''
        links_block = f'\n{links_html}' if links_html else ''
        imgs_block = f'\n                  <div class="details-images">\n{imgs_html}\n                  </div>' if imgs_html else ''

        rows_html.append(f'''          <!-- {num}. {p['title']} -->
          <tr class="project-row" data-project-id="{slug}" data-preview-image="{preview_img}">
            <td class="col-project">{html.escape(p['title'])}</td>
            <td class="col-category">{html.escape(p['category'])}</td>
            <td class="col-year">{html.escape(p['year'])}</td>
          </tr>
          <tr class="project-details" id="{slug}-details">
            <td colspan="3">
              <div class="details-container">
                <div class="details-grid">
                  <div class="details-info">
{desc_block}{body_block}{links_block}
                  </div>{imgs_block}
                </div>
              </div>
            </td>
          </tr>''')

    rows_html.append('''          <tr class="lab-link-row" onclick="window.location.href='den.html'">
            <td class="col-project" colspan="3">hoarder den of crap from before all this</td>
          </tr>''')

    tbody_html = '\n\n'.join(rows_html)

    with open(ART_HTML, 'r', encoding='utf-8') as f:
        content = f.read()

    content = re.sub(
        r'(<table class="projects-table">[\s\S]*?<tbody>)([\s\S]*?)(</tbody>)',
        f'\\1\n\n{tbody_html}\n\n        \\3',
        content,
        count=1,
    )

    with open(ART_HTML, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f'Successfully updated {ART_HTML} with {len(projects)} projects!')


if __name__ == '__main__':
    targets = sys.argv[1:] or ['work', 'art']
    if 'work' in targets:
        sync_work()
    if 'art' in targets:
        sync_art()
