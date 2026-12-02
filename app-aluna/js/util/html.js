// Escapa texto para HTML e transforma **negrito** em <strong>.
export function esc(txt) {
  return String(txt ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function md(txt) {
  return esc(txt).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

// Texto sem marcações, para a voz.
export function semMarcas(txt) {
  return String(txt ?? '').replace(/\*\*/g, '').replace(/_{2,}/g, 'lacuna');
}
