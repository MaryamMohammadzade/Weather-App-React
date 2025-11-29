const KEY = "searchHistory";
const LIMIT = 3;

export function getSearchHistory() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr;
  } catch {
    return [];
  }
}

export function pushSearchHistory(city) {
  if (!city || !city.trim()) return;

  const current = getSearchHistory();

  const filtered = [city.trim(), ...current.filter((c) => c !== city.trim())];
  const sliced = filtered.slice(0, LIMIT);
  sessionStorage.setItem(KEY, JSON.stringify(sliced));

  window.dispatchEvent(new CustomEvent("historyUpdated", { detail: sliced }));
}
