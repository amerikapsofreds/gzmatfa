const KEY = 'gizem-atlasi-saved-v1';
export function getSaved() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
  catch { return []; }
}
export function toggleSaved(id) {
  const current = getSaved();
  const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
export function isSaved(id) { return getSaved().includes(id); }
export function slugCountry(name) { return name.toLocaleLowerCase('tr-TR'); }
