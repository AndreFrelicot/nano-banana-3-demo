import "./devlog.css";

const labels = {
  fr: "Lire l’article sur Nano Banana 3",
  en: "Read the Nano Banana 3 article",
  es: "Leer el artículo sobre Nano Banana 3",
  "pt-BR": "Ler o artigo sobre o Nano Banana 3",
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
    const post = import.meta.env.VITE_DEVLOG_POST ?? "2026/12/nano-banana-3-game-design/";
    link.href = `https://andrefrelicot.dev/${locale}/${post}`;
    link.hreflang = i18n.lang;
    link.title = labels[i18n.lang];
    link.setAttribute("aria-label", `Devlog · André Frélicot — ${link.title}`);
  }
  sync();
  i18n.onChange(sync);
}
