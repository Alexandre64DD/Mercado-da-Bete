
export function statusClass(s) {
  return s === 'Entregue'
    ? 'done'
    : s === 'Em andamento'
    ? 'progress'
    : 'pending';
}

export function statusIcon(s) {
  return s === 'Entregue'
    ? '✓'
    : s === 'Em andamento'
    ? '🚚'
    : '⏳';
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}
