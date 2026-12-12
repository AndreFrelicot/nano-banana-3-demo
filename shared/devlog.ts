import "./devlog.css";

const labels = {
  fr: "Lire le devlog",
  en: "Read the devlog",
  es: "Leer el devlog",
  "pt-BR": "Ler o devlog",
};

export function mountDevlog(i18n: {
  lang: keyof typeof labels;
  onChange(listener: () => void): void;
}) {
  const header = document.querySelector(".masthead-top, .top, .mast-right")!;
  const link = document.createElement("a");
  link.className = "devlog-link";
  link.innerHTML = '← Devlog<span> · André Frélicot</span>';
  header.prepend(link);

  function sync() {
    const locale = i18n.lang === "pt-BR" ? "pt" : i18n.lang;
    const post = import.meta.env.VITE_DEVLOG_POST || "";
    link.href = `https://andrefrelicot.dev/${locale}/${post}`;
    link.hreflang = i18n.lang;
    link.title = labels[i18n.lang];
    link.setAttribute("aria-label", `Devlog · André Frélicot — ${link.title}`);
  }
  sync();
  i18n.onChange(sync);
}
