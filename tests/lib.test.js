import test from 'node:test';
import assert from 'node:assert/strict';
import { filterVulnerabilities, formatDate, summarizeCatalog } from '../src/lib.js';

const rows = [
  { cveID: 'CVE-2024-0001', vendorProject: 'Acme', product: 'Widget', shortDescription: 'Remote code execution', dateAdded: '2024-01-01' },
  { cveID: 'CVE-2025-0002', vendorProject: 'Globex', product: 'Portal', shortDescription: 'Authentication bypass', dateAdded: '2025-02-01' },
  { cveID: 'CVE-2023-0003', vendorProject: 'Acme', product: 'Server', shortDescription: 'Memory issue', dateAdded: '2023-03-01' }
];

test('search matches CVE, vendor, product, and description', () => {
  assert.equal(filterVulnerabilities(rows, 'authentication').length, 1);
  assert.equal(filterVulnerabilities(rows, 'ACME').length, 2);
  assert.equal(filterVulnerabilities(rows, 'CVE-2024').length, 1);
});
test('vendor filter and newest-first ordering work together', () => {
  const result = filterVulnerabilities(rows, '', 'Acme');
  assert.deepEqual(result.map(item => item.cveID), ['CVE-2024-0001', 'CVE-2023-0003']);
});
test('summary counts records and distinct vendors', () => {
  assert.deepEqual(summarizeCatalog(rows), { total: 3, vendors: 2 });
});
test('dates are formatted and missing dates are safe', () => {
  assert.match(formatDate('2025-02-01'), /Feb/);
  assert.equal(formatDate(''), 'Not listed');
});
