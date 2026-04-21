/**
 * Print Utility for Wheat-Mill System
 * Generates beautiful printable HTML pages with Arabic RTL support
 */

interface PrintColumn {
    header: string;
    key: string;
    align?: 'right' | 'center' | 'left';
    format?: (value: any, row?: any) => string;
}

interface PrintSummaryItem {
    label: string;
    value: string;
    color?: string;
}

interface PrintOptions {
    title: string;
    subtitle?: string;
    date?: string;
    columns: PrintColumn[];
    data: any[];
    summaryCards?: PrintSummaryItem[];
    footerTotals?: { label: string; value: string }[];
    filters?: { label: string; value: string }[];
    accentColor?: string;
    extraSections?: { title: string; html: string }[];
}

const getAccentColors = (color: string) => {
    const colors: Record<string, { primary: string; secondary: string; light: string; border: string; text: string }> = {
        wheat: { primary: '#92702A', secondary: '#B8860B', light: '#FDF6E3', border: '#D4A843', text: '#5C4A1E' },
        green: { primary: '#16A34A', secondary: '#22C55E', light: '#F0FDF4', border: '#86EFAC', text: '#166534' },
        orange: { primary: '#EA580C', secondary: '#F97316', light: '#FFF7ED', border: '#FDBA74', text: '#9A3412' },
        blue: { primary: '#2563EB', secondary: '#3B82F6', light: '#EFF6FF', border: '#93C5FD', text: '#1E40AF' },
        amber: { primary: '#D97706', secondary: '#F59E0B', light: '#FFFBEB', border: '#FCD34D', text: '#92400E' },
        red: { primary: '#DC2626', secondary: '#EF4444', light: '#FEF2F2', border: '#FCA5A5', text: '#991B1B' },
        gold: { primary: '#B8860B', secondary: '#DAA520', light: '#FDF6E3', border: '#E8C547', text: '#6D4C0A' },
    };
    return colors[color] || colors.wheat;
};

const printStyles = (accent: ReturnType<typeof getAccentColors>) => `
  @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  @page {
    size: A4;
    margin: 15mm 12mm;
  }

  body {
    font-family: 'Tajawal', 'Segoe UI', Tahoma, Arial, sans-serif;
    direction: rtl;
    background: #fff;
    color: #1a1a2e;
    font-size: 11pt;
    line-height: 1.6;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  .print-container {
    max-width: 100%;
    padding: 0;
  }

  /* ===== HEADER ===== */
  .print-header {
    background: linear-gradient(135deg, ${accent.primary} 0%, ${accent.secondary} 100%);
    color: white;
    padding: 20px 28px;
    border-radius: 12px;
    margin-bottom: 16px;
    position: relative;
    overflow: hidden;
  }

  .print-header::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
    pointer-events: none;
  }

  .print-header-content {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .print-header h1 {
    font-size: 22pt;
    font-weight: 800;
    letter-spacing: -0.5px;
    text-shadow: 0 1px 2px rgba(0,0,0,0.15);
  }

  .print-header .subtitle {
    font-size: 10pt;
    opacity: 0.9;
    margin-top: 2px;
    font-weight: 400;
  }

  .print-header .date-badge {
    background: rgba(255,255,255,0.2);
    backdrop-filter: blur(4px);
    padding: 6px 16px;
    border-radius: 8px;
    font-size: 10pt;
    font-weight: 500;
    border: 1px solid rgba(255,255,255,0.25);
  }

  .print-header .company-name {
    font-size: 9pt;
    opacity: 0.85;
    margin-top: 4px;
    font-weight: 300;
  }

  /* ===== FILTERS ===== */
  .filters-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 14px;
    padding: 10px 16px;
    background: ${accent.light};
    border: 1px solid ${accent.border}40;
    border-radius: 8px;
  }

  .filter-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 12px;
    background: white;
    border: 1px solid ${accent.border}80;
    border-radius: 6px;
    font-size: 9pt;
    color: ${accent.text};
    font-weight: 500;
  }

  .filter-chip .filter-label {
    color: #666;
    font-weight: 400;
  }

  /* ===== SUMMARY CARDS ===== */
  .summary-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 10px;
    margin-bottom: 16px;
  }

  .summary-card {
    padding: 12px 16px;
    border-radius: 10px;
    border: 1px solid #e5e7eb;
    background: #fafafa;
    text-align: center;
  }

  .summary-card .summary-label {
    font-size: 8.5pt;
    color: #6b7280;
    margin-bottom: 4px;
    font-weight: 500;
  }

  .summary-card .summary-value {
    font-size: 15pt;
    font-weight: 800;
    color: ${accent.primary};
  }

  .summary-card .summary-unit {
    font-size: 8pt;
    color: #9ca3af;
    margin-top: 1px;
  }

  .summary-card.highlight {
    background: linear-gradient(135deg, ${accent.primary}, ${accent.secondary});
    color: white;
    border-color: transparent;
  }

  .summary-card.highlight .summary-label { color: rgba(255,255,255,0.85); }
  .summary-card.highlight .summary-value { color: white; }
  .summary-card.highlight .summary-unit { color: rgba(255,255,255,0.7); }

  /* ===== TABLE ===== */
  .table-wrapper {
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid #e5e7eb;
    margin-bottom: 16px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 10pt;
  }

  thead tr {
    background: linear-gradient(135deg, ${accent.primary}, ${accent.secondary});
    color: white;
  }

  thead th {
    padding: 10px 12px;
    font-weight: 700;
    font-size: 9.5pt;
    white-space: nowrap;
    text-align: right;
    letter-spacing: 0.2px;
  }

  thead th.center { text-align: center; }
  thead th.left { text-align: left; }

  tbody tr {
    border-bottom: 1px solid #f3f4f6;
  }

  tbody tr:nth-child(even) {
    background: ${accent.light}60;
  }

  tbody tr:last-child {
    border-bottom: none;
  }

  tbody td {
    padding: 8px 12px;
    text-align: right;
    font-size: 10pt;
    color: #374151;
  }

  tbody td.center { text-align: center; }
  tbody td.left { text-align: left; }

  tbody td.number {
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    direction: ltr;
    text-align: center;
  }

  /* Footer Totals Row */
  tfoot tr {
    background: linear-gradient(135deg, ${accent.primary}15, ${accent.secondary}15);
    border-top: 2px solid ${accent.primary};
  }

  tfoot td {
    padding: 10px 12px;
    font-weight: 800;
    font-size: 10.5pt;
    color: ${accent.text};
    text-align: right;
  }

  /* ===== EXTRA SECTIONS ===== */
  .extra-section {
    margin-bottom: 16px;
    page-break-inside: avoid;
  }

  .extra-section h3 {
    font-size: 12pt;
    font-weight: 700;
    color: ${accent.primary};
    margin-bottom: 10px;
    padding-bottom: 6px;
    border-bottom: 2px solid ${accent.border}60;
  }

  /* ===== FOOTER ===== */
  .print-footer {
    margin-top: 20px;
    padding: 12px 0;
    border-top: 2px solid ${accent.border}40;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 8pt;
    color: #9ca3af;
  }

  .print-footer .footer-left { }
  .print-footer .footer-right {
    direction: ltr;
    text-align: left;
  }

  /* ===== PRINT-SPECIFIC ===== */
  @media print {
    body { background: white; }
    .print-header { 
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .no-print { display: none !important; }
    .table-wrapper { page-break-inside: auto; }
    tbody tr { page-break-inside: avoid; }
  }

  /* ===== PRINT BUTTON ===== */
  .print-actions {
    position: fixed;
    top: 20px;
    left: 20px;
    display: flex;
    gap: 8px;
    z-index: 1000;
  }

  .print-btn {
    padding: 10px 24px;
    background: linear-gradient(135deg, ${accent.primary}, ${accent.secondary});
    color: white;
    border: none;
    border-radius: 10px;
    font-family: 'Tajawal', sans-serif;
    font-size: 11pt;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 4px 12px ${accent.primary}40;
    transition: all 0.2s;
  }

  .print-btn:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 16px ${accent.primary}50;
  }

  .close-btn {
    padding: 10px 20px;
    background: #f3f4f6;
    color: #374151;
    border: 1px solid #d1d5db;
    border-radius: 10px;
    font-family: 'Tajawal', sans-serif;
    font-size: 11pt;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }

  .close-btn:hover {
    background: #e5e7eb;
  }
`;

export function openPrintWindow(options: PrintOptions) {
    const {
        title,
        subtitle,
        date,
        columns,
        data,
        summaryCards,
        footerTotals,
        filters,
        accentColor = 'wheat',
        extraSections,
    } = options;

    const accent = getAccentColors(accentColor);
    const printDate = date || new Date().toLocaleDateString('ar-IQ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long',
    });

    // Build filters HTML
    const filtersHtml = filters && filters.length > 0
        ? `<div class="filters-bar">
        ${filters.map(f => `<span class="filter-chip"><span class="filter-label">${f.label}:</span> ${f.value}</span>`).join('')}
       </div>`
        : '';

    // Build summary cards HTML
    const summaryHtml = summaryCards && summaryCards.length > 0
        ? `<div class="summary-grid">
        ${summaryCards.map(card => `
          <div class="summary-card ${card.color === 'highlight' ? 'highlight' : ''}">
            <div class="summary-label">${card.label}</div>
            <div class="summary-value">${card.value}</div>
          </div>
        `).join('')}
       </div>`
        : '';

    // Build table rows
    const tableRows = data.map((row, index) => {
        const cells = columns.map(col => {
            const value = col.format ? col.format(row[col.key], row) : row[col.key];
            const alignClass = col.align === 'center' ? 'center' : col.align === 'left' ? 'left' : '';
            return `<td class="${alignClass}">${value ?? '—'}</td>`;
        }).join('');
        return `<tr>${cells}</tr>`;
    }).join('');

    // Build footer totals
    const footerHtml = footerTotals && footerTotals.length > 0
        ? `<tfoot><tr>${footerTotals.map(ft => `<td>${ft.label || ''} ${ft.value}</td>`).join('')}</tr></tfoot>`
        : '';

    // Build extra sections
    const extraHtml = extraSections
        ? extraSections.map(s => `<div class="extra-section"><h3>${s.title}</h3>${s.html}</div>`).join('')
        : '';

    // Build column headers
    const headerCells = columns.map(col => {
        const alignClass = col.align === 'center' ? 'center' : col.align === 'left' ? 'left' : '';
        return `<th class="${alignClass}">${col.header}</th>`;
    }).join('');

    const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} - نظام المطحنة</title>
  <style>${printStyles(accent)}</style>
</head>
<body>
  <div class="print-actions no-print">
    <button class="print-btn" onclick="window.print()">🖨️ طباعة</button>
    <button class="close-btn" onclick="window.close()">✕ إغلاق</button>
  </div>

  <div class="print-container">
    <!-- Header -->
    <div class="print-header">
      <div class="print-header-content">
        <div>
          <h1>${title}</h1>
          ${subtitle ? `<div class="subtitle">${subtitle}</div>` : ''}
          <div class="company-name">نظام إدارة المطحنة - النبراس</div>
        </div>
        <div class="date-badge">${printDate}</div>
      </div>
    </div>

    <!-- Filters -->
    ${filtersHtml}

    <!-- Summary Cards -->
    ${summaryHtml}

    <!-- Extra Sections (before table) -->
    ${extraHtml}

    <!-- Data Table -->
    ${data.length > 0 ? `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>${headerCells}</tr>
        </thead>
        <tbody>${tableRows}</tbody>
        ${footerHtml}
      </table>
    </div>
    ` : '<div style="text-align:center;padding:40px;color:#9ca3af;font-size:12pt;">لا توجد بيانات للعرض</div>'}

    <!-- Footer -->
    <div class="print-footer">
      <div class="footer-left">نظام إدارة المطحنة - النبراس © ${new Date().getFullYear()}</div>
      <div class="footer-right">${new Date().toLocaleString('ar-IQ')}</div>
    </div>
  </div>
</body>
</html>`;

    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (printWindow) {
        printWindow.document.write(html);
        printWindow.document.close();
    }
}
