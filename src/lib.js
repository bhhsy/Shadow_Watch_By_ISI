export function formatDate(value) {
  if (!value) return 'Not listed';
  const parsed = new Date(value.length === 10 ? value + 'T00:00:00Z' : value);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(parsed);
}
export function filterVulnerabilities(items, query = '', vendor = 'all') {
  const term = query.trim().toLowerCase();
  return items
    .filter(item => vendor === 'all' || item.vendorProject === vendor)
    .filter(item => !term || [item.cveID, item.vendorProject, item.product, item.shortDescription].filter(Boolean).join(' ').toLowerCase().includes(term))
    .sort((a, b) => (b.dateAdded || '').localeCompare(a.dateAdded || ''));
}
export function summarizeCatalog(items) {
  return { total: items.length, vendors: new Set(items.map(item => item.vendorProject).filter(Boolean)).size };
}
