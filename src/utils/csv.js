export function downloadCsv(filename, rows, headers, separator = ';') {
  const escape = (val) => {
    const s = String(val ?? '');
    if (s.includes(separator) || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };

  const headerLine = headers.map((h) => escape(h.label)).join(separator);
  const bodyLines = rows.map((row) =>
    headers.map((h) => escape(row[h.key])).join(separator),
  );
  const csv = '\ufeff' + [headerLine, ...bodyLines].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
