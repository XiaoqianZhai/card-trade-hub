const KEY = "cth-acting-as";

export type ActingAs = { id: number; name: string };

export function getActingAs(): ActingAs | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    if (typeof value?.id === "number" && typeof value?.name === "string") {
      return value;
    }
  } catch {}
  return null;
}

export function setActingAs(member: ActingAs | null) {
  if (member) {
    window.localStorage.setItem(KEY, JSON.stringify(member));
  } else {
    window.localStorage.removeItem(KEY);
  }
  window.dispatchEvent(new Event("acting-as-changed"));
}

export function onActingAsChanged(callback: () => void) {
  window.addEventListener("acting-as-changed", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("acting-as-changed", callback);
    window.removeEventListener("storage", callback);
  };
}
