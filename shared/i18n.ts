// Tiny i18n for the devlog showcase apps: fr, en, es, pt-BR.

export type Lang = "fr" | "en" | "es" | "pt-BR";

export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: "fr", label: "FR", name: "Français" },
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
  { code: "pt-BR", label: "PT", name: "Português (Brasil)" },
];

const STORE = "devlog:lang";
type Messages = Record<Lang, Record<string, string>>;

function pick(): Lang {
  const codes = LANGS.map((l) => l.code);
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl && codes.some((lang) => lang === fromUrl)) return fromUrl as Lang;
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(STORE);
  } catch {
    // Third-party frames may have no storage access.
  }
  if (stored && codes.some((lang) => lang === stored)) return stored as Lang;
  for (const n of navigator.languages ?? [navigator.language]) {
    const low = n.toLowerCase();
    if (low.startsWith("pt")) return "pt-BR";
    const base = low.slice(0, 2);
    if ((codes as string[]).includes(base)) return base as Lang;
  }
  return "en";
}

class I18n {
  lang: Lang = "en";
  private messages: Messages | null = null;
  private listeners: (() => void)[] = [];

  init(messages: Messages): void {
    this.messages = messages;
    this.lang = pick();
    this.apply();
  }

  /** Translate a key; {name} placeholders are filled from vars. Falls back to en, then fr, then the key. */
  t(key: string, vars: Record<string, string | number> = {}): string {
    const m = this.messages;
    const s = m?.[this.lang]?.[key] ?? m?.en?.[key] ?? m?.fr?.[key] ?? key;
    return s.replace(/\{(\w+)\}/g, (_, k: string) =>
      k in vars ? String(vars[k]) : `{${k}}`,
    );
  }

  set(lang: Lang): void {
    if (lang === this.lang) return;
    this.lang = lang;
    localStorage.setItem(STORE, lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    this.apply();
    this.listeners.forEach((f) => f());
  }

  onChange(f: () => void): void {
    this.listeners.push(f);
  }

  /** Small FR / EN / ES / PT switch. */
  mountSwitch(host: HTMLElement): void {
    host.classList.add("lang-switch");
    host.setAttribute("role", "group");
    host.innerHTML = "";
    for (const l of LANGS) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = l.label;
      b.title = l.name;
      b.lang = l.code;
      b.dataset.lang = l.code;
      b.addEventListener("click", () => this.set(l.code));
      host.appendChild(b);
    }
    const sync = () =>
      host.querySelectorAll<HTMLButtonElement>("button").forEach((b) => {
        const on = b.dataset.lang === this.lang;
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", String(on));
      });
    sync();
    this.onChange(sync);
  }

  private apply(): void {
    document.documentElement.lang = this.lang;
    const each = (attr: string, f: (el: HTMLElement, v: string) => void) =>
      document
        .querySelectorAll<HTMLElement>(`[${attr}]`)
        .forEach((el) => f(el, this.t(el.getAttribute(attr)!)));
    each("data-i18n", (el, v) => (el.textContent = v));
    each("data-i18n-html", (el, v) => (el.innerHTML = v));
    each("data-i18n-title", (el, v) => (el.title = v));
    each("data-i18n-aria", (el, v) => el.setAttribute("aria-label", v));
    each("data-i18n-alt", (el, v) => el.setAttribute("alt", v));
    each("data-i18n-placeholder", (el, v) => el.setAttribute("placeholder", v));
    const m = this.messages?.[this.lang];
    if (m?.["meta.title"]) document.title = this.t("meta.title");
    if (m?.["meta.description"])
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute("content", this.t("meta.description"));
  }
}

export const i18n = new I18n();
export const t = (
  key: string,
  vars?: Record<string, string | number>,
): string => i18n.t(key, vars);
