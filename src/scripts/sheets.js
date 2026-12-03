/**
 * Shared Google Sheets CMS helpers (used by index.html RN modal & boringversion.html).
 */
export const GOOGLE_SHEET_ID = '1_cWMuByNoaVtMNV8bSlZ0D_cg0EerDHAvXv5Ly07U8A';

export function extractSheetId(idOrUrl = GOOGLE_SHEET_ID) {
  const trimmed = (idOrUrl || '').trim();
  const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match && match[1] ? match[1] : trimmed;
}

export function parseCSV(text) {
  const rows = [];
  let row = [''];
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const next = text[i + 1];
    if (c === '"') {
      if (inQuotes && next === '"') {
        row[row.length - 1] += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === ',' && !inQuotes) {
      row.push('');
    } else if ((c === '\r' || c === '\n') && !inQuotes) {
      if (c === '\r' && next === '\n') i++;
      rows.push(row);
      row = [''];
    } else {
      row[row.length - 1] += c;
    }
  }

  if (row.length > 1 || row[0] !== '') {
    rows.push(row);
  }
  return rows;
}

export function formatMarkdown(text, paragraphClass = '') {
  if (!text) return '';
  const cls = paragraphClass ? ` class="${paragraphClass}"` : '';
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  html = html.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );
  html = html.replace(
    /(^|[^"'>\/])(https?:\/\/[^\s<]+)/g,
    '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>'
  );

  const paragraphs = html.split(/\n\s*\n/).filter((p) => p.trim());
  if (paragraphs.length > 1) {
    return paragraphs.map((p) => `<p${cls}>${p.replace(/\n/g, '<br>')}</p>`).join('');
  }
  return `<p${cls}>${html.replace(/\n/g, '<br>')}</p>`;
}

export function formatTextWithLinks(text) {
  if (!text) return '';
  if (/<a\s+href=/i.test(text)) return text;
  let formatted = text.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline;">$1</a>'
  );
  formatted = formatted.replace(
    /(^|[^"'>\/])(https?:\/\/[^\s<]+)/g,
    '$1<a href="$2" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline;">$2</a>'
  );
  return formatted;
}

export function parseLinks(raw, fallbackLabel = 'Link') {
  if (!raw) return [];
  const items = raw
    .split(/[\n|]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const links = [];

  items.forEach((item) => {
    const mdMatch = item.match(/\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/);
    if (mdMatch) {
      links.push({ label: mdMatch[1], url: mdMatch[2] });
      return;
    }
    const colonMatch = item.match(/^([^:]+):\s*(https?:\/\/.+)$/);
    if (colonMatch) {
      links.push({ label: colonMatch[1].trim(), url: colonMatch[2].trim() });
      return;
    }
    const urlMatch = item.match(/https?:\/\/[^\s]+/);
    if (urlMatch) {
      links.push({ label: fallbackLabel, url: urlMatch[0] });
    }
  });
  return links;
}

export function parseCsvProjects(csvText) {
  const rows = parseCSV(csvText);
  if (!rows || rows.length < 2) return [];

  const headers = rows[0].map((h) => (h || '').toLowerCase().trim());
  let titleIdx = headers.findIndex((h) => h.includes('title') || h.includes('name') || h.includes('project'));
  let yearIdx = headers.findIndex((h) => h.includes('year') || h.includes('date'));
  let descIdx = headers.findIndex(
    (h) => h.includes('desc') || h.includes('detail') || h.includes('text') || h.includes('body') || h.includes('info')
  );
  let linkIdx = headers.findIndex(
    (h) => h.includes('link') || h.includes('url') || h.includes('href') || h.includes('action')
  );

  if (titleIdx === -1) titleIdx = 0;
  if (yearIdx === -1) yearIdx = 2;
  if (descIdx === -1) descIdx = 3;
  if (linkIdx === -1) linkIdx = 5;

  const projects = [];
  rows.slice(1).forEach((r) => {
    const title = (r[titleIdx] || '').trim();
    if (!title) return;
    const year = (r[yearIdx] || '').trim();
    let description = (r[descIdx] || '').trim();
    if (description.toLowerCase() === 'xxx') description = '';
    const linksRaw = (r[linkIdx] || '').trim();

    projects.push({
      title,
      year,
      description,
      links: parseLinks(linksRaw),
    });
  });
  return projects;
}

export function parseGvizRnResponse(rawText) {
  const match = rawText.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);?/);
  const jsonStr = match ? match[1] : rawText.substring(rawText.indexOf('{'), rawText.lastIndexOf('}') + 1);
  const data = JSON.parse(jsonStr);
  const table = data.table;
  if (!table) return { intro: '', events: [] };

  const cols = table.cols || [];
  const rows = table.rows || [];

  let headers = cols.map((c) => (c && c.label ? c.label.toLowerCase().trim() : ''));
  let dataRows = rows;

  const hasNamedCols = headers.some(
    (h) => h.includes('title') || h.includes('desc') || h.includes('link') || h.includes('url') || h.includes('event') || h.includes('name')
  );

  if (!hasNamedCols && rows.length > 0) {
    const firstRowVals = (rows[0].c || []).map((cell) =>
      cell && cell.v !== null && cell.v !== undefined ? String(cell.v).toLowerCase().trim() : ''
    );
    if (
      firstRowVals.some(
        (v) => v.includes('title') || v.includes('desc') || v.includes('link') || v.includes('url') || v.includes('event') || v.includes('name')
      )
    ) {
      headers = firstRowVals;
      dataRows = rows.slice(1);
    }
  }

  let titleIdx = headers.findIndex((h) => h.includes('title') || h.includes('event') || h.includes('name') || h.includes('project'));
  let descIdx = headers.findIndex(
    (h) => h.includes('desc') || h.includes('detail') || h.includes('text') || h.includes('blurb') || h.includes('info') || h.includes('notes')
  );
  let linkIdx = headers.findIndex(
    (h) => h.includes('link') || h.includes('url') || h.includes('href') || h.includes('site') || h.includes('website')
  );

  if (titleIdx === -1) titleIdx = 0;
  if (descIdx === -1) descIdx = 1;
  if (linkIdx === -1) linkIdx = 2;

  let intro = '';
  const events = [];

  dataRows.forEach((r) => {
    if (!r || !r.c) return;
    const getVal = (idx) => (r.c[idx] && r.c[idx].v !== null && r.c[idx].v !== undefined ? String(r.c[idx].v).trim() : '');
    const title = getVal(titleIdx);
    const desc = getVal(descIdx);
    let link = getVal(linkIdx);

    if (!title && !desc) return;

    const urlMatch = link ? link.match(/https?:\/\/[^\s\)]+/) : null;
    if (urlMatch) {
      link = urlMatch[0];
    } else if (!link.startsWith('/') && !link.startsWith('mailto:')) {
      link = '';
    }

    const tLower = title.toLowerCase();
    if (tLower.startsWith('intro') || tLower.startsWith('[intro]') || tLower.startsWith('blurb') || tLower.startsWith('about')) {
      intro = desc || title;
    } else {
      events.push({ title, description: desc, link });
    }
  });

  return { intro, events };
}

export async function fetchSheetCsv(tabName, sheetId = GOOGLE_SHEET_ID) {
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}&t=${Date.now()}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch sheet tab "${tabName}"`);
  return res.text();
}
