// site-map: mapa enxuto da página para agentes navegarem sem se perder.
// Cole este arquivo inteiro na ferramenta de JavaScript do navegador.
// Ele cria window.__siteMap e devolve um resumo curto.
// Depois use: __siteMap.page(n), __siteMap.find("texto"), __siteMap.routes(n),
// __siteMap.headings(), __siteMap.locate(i), __siteMap.refresh().
// Modo conteúdo (análise de página): __siteMap.content(), .outline(n), .posts(n), .text(n), .social(n).
(() => {
  const MAX_LABEL = 60;
  const PAGE_CHARS = 850; // o retorno das ferramentas costuma ser cortado perto de 1000

  const clean = (s) => (s || "").replace(/\s+/g, " ").trim().slice(0, MAX_LABEL);
  const esc = (s) => s.replace(/"/g, '\\"');

  const visible = (el) => {
    if (el.type === "file") return true; // inputs de arquivo costumam ser ocultos e são úteis
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return false;
    const st = getComputedStyle(el);
    return st.visibility !== "hidden" && st.display !== "none";
  };

  // id gerado automaticamente (React, frameworks) não serve como referência estável
  const stableId = (id) =>
    id && !/^[:_]|^[a-z]{0,2}\d|[0-9a-f]{8,}|:r\w+:|^ember|^react/i.test(id) && id.length < 40;

  const unique = (sel) => {
    try { return document.querySelectorAll(sel).length === 1; } catch { return false; }
  };

  const shortXPath = (el) => {
    const parts = [];
    let node = el;
    while (node && node.nodeType === 1 && parts.length < 6) {
      if (node.id && stableId(node.id)) {
        parts.unshift(`//*[@id="${node.id}"]`);
        return parts.join("/");
      }
      const tag = node.tagName.toLowerCase();
      const sibs = node.parentNode
        ? [...node.parentNode.children].filter((c) => c.tagName === node.tagName)
        : [];
      parts.unshift(sibs.length > 1 ? `${tag}[${sibs.indexOf(node) + 1}]` : tag);
      node = node.parentNode;
    }
    return "//" + parts.join("/");
  };

  const selectorFor = (el) => {
    const tag = el.tagName.toLowerCase();
    if (el.id && stableId(el.id) && unique(`#${CSS.escape(el.id)}`)) return `#${el.id}`;
    for (const attr of ["data-testid", "data-test", "data-qa", "name", "aria-label", "placeholder", "title"]) {
      const v = el.getAttribute(attr);
      if (v && v.length < 80) {
        const sel = `${tag}[${attr}="${esc(v)}"]`;
        if (unique(sel)) return sel;
      }
    }
    const href = el.getAttribute("href");
    if (href && !href.startsWith("javascript")) {
      const sel = `a[href="${esc(href)}"]`;
      if (unique(sel)) return sel;
    }
    return shortXPath(el);
  };

  const roleOf = (el) => {
    const r = el.getAttribute("role");
    if (r) return r;
    const tag = el.tagName.toLowerCase();
    if (tag === "a") return "link";
    if (tag === "input") return el.type === "file" ? "file" : el.type === "checkbox" ? "checkbox" : "input";
    return tag;
  };

  const labelOf = (el) =>
    clean(
      el.getAttribute("aria-label") ||
        el.innerText ||
        el.getAttribute("placeholder") ||
        el.getAttribute("title") ||
        el.getAttribute("alt") ||
        el.value ||
        (el.labels && el.labels[0] && el.labels[0].innerText) ||
        el.getAttribute("name") ||
        ""
    );

  const build = () => {
    const query =
      'a[href],button,input,select,textarea,[role="button"],[role="link"],[role="tab"],' +
      '[role="menuitem"],[role="menuitemradio"],[role="checkbox"],[role="combobox"],' +
      '[role="textbox"],[role="switch"],[contenteditable="true"]';
    const seen = new Set();
    const items = [];
    for (const el of document.querySelectorAll(query)) {
      if (!visible(el)) continue;
      const label = labelOf(el);
      const role = roleOf(el);
      if (!label && role !== "file" && role !== "input" && role !== "textarea") continue;
      const key = role + "|" + label;
      if (seen.has(key) && role === "link") continue; // links repetidos poluem o mapa
      seen.add(key);
      const flags = [];
      if (el.disabled || el.getAttribute("aria-disabled") === "true") flags.push("off");
      if (el.type === "file") flags.push("oculto");
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) flags.push("fora");
      items.push({ el, role, label, sel: selectorFor(el), flags });
    }

    const origin = location.origin;
    const routes = [
      ...new Set(
        [...document.querySelectorAll("a[href]")]
          .map((a) => a.href)
          .filter((h) => h.startsWith(origin))
          .map((h) => h.slice(origin.length).split("#")[0].split("?")[0]) // sem query: evita tokens e duplicatas
          .filter((p) => p && p !== "/")
      ),
    ].sort();

    const headings = [...document.querySelectorAll("h1,h2,h3,[role=heading]")]
      .filter(visible)
      .map((h) => clean(h.innerText))
      .filter(Boolean);

    return { items, routes, headings: [...new Set(headings)] };
  };

  const line = (it, i) => `${i}|${it.role}|${it.label}|${it.sel}${it.flags.length ? "|" + it.flags.join(",") : ""}`;

  const paginate = (lines) => {
    const pages = [];
    let cur = "";
    for (const l of lines) {
      if (cur.length + l.length + 1 > PAGE_CHARS && cur) { pages.push(cur); cur = ""; }
      cur += (cur ? "\n" : "") + l;
    }
    if (cur) pages.push(cur);
    return pages;
  };

  // ---------- modo conteúdo: insumo para análise (marketing, SEO, autoridade) ----------
  const meta = (n) =>
    (document.querySelector(`meta[name="${n}"],meta[property="${n}"]`) || {}).content || "";

  const COUNT_RE =
    /([\d.,]+\s?(mil|mi|k|m|bi)?)\s+(seguidores|followers|curtidas|likes|publicações|posts|seguindo|following|avaliações|reviews|visualizações|views|comentários|comments|compartilhamentos|shares)/gi;

  const buildContent = () => {
    const body = document.body.innerText || "";
    const counts = [...new Set([...body.matchAll(COUNT_RE)].map((m) => clean(m[0])))].slice(0, 15);

    const links = [...document.querySelectorAll("a[href]")].map((a) => a.href);
    const external = links.filter((h) => h.startsWith("http") && !h.startsWith(location.origin));
    const SOCIAL = /instagram|facebook|linkedin|youtube|tiktok|twitter|x\.com|wa\.me|whatsapp|threads/i;
    const social = [...new Set(external.filter((h) => SOCIAL.test(h)).map((h) => h.split("?")[0]))];

    const imgs = [...document.images].filter(visible);
    const noAlt = imgs.filter((i) => !i.alt || !i.alt.trim()).length;

    const ctas = [...document.querySelectorAll('button,a,[role="button"]')]
      .filter(visible)
      .map((el) => clean(el.innerText))
      .filter((t) => t && t.length > 2 && t.length < 40);
    const ctaTop = Object.entries(ctas.reduce((m, t) => ((m[t] = (m[t] || 0) + 1), m), {}))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([t, n]) => (n > 1 ? `${t} (${n})` : t));

    const jsonld = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((s) => { try { const j = JSON.parse(s.textContent); return [].concat(j).map((x) => x["@type"]).join(","); } catch { return ""; } })
      .filter(Boolean);

    const hTree = [...document.querySelectorAll("h1,h2,h3")]
      .filter(visible)
      .map((h) => `${h.tagName.toLowerCase()} ${clean(h.innerText)}`)
      .filter((s) => s.length > 3);

    // posts: artigos (Facebook, blogs, LinkedIn) ...
    const postEls = [...document.querySelectorAll('article,[role="article"]')].filter(visible);
    const posts = postEls.slice(0, 30).map((p) => {
      const t = (p.innerText || "").replace(/\s+/g, " ").trim();
      const nums = [...t.matchAll(COUNT_RE)].map((m) => clean(m[0])).slice(0, 4).join(", ");
      const time = (p.querySelector("time,abbr") || {}).textContent || "";
      return `${clean(time) || "?"} | ${t.slice(0, 140)}${nums ? " | " + nums : ""}`;
    });
    // ... e cartões de mídia (grade do Instagram, vídeos, galerias): link com imagem
    // cujo texto alternativo costuma trazer data e legenda
    const MEDIA = /\/(p|reel|reels|tv|posts|videos|watch|status|photo|shorts)\//i;
    const tipo = (href) =>
      /reel|shorts/i.test(href) ? "reel" : /video|watch|tv/i.test(href) ? "video" : "post";
    [...document.querySelectorAll("a[href]")]
      .filter((a) => MEDIA.test(a.getAttribute("href")) && a.querySelector("img") && visible(a))
      .slice(0, 30)
      .forEach((a) => {
        const alt = (a.querySelector("img").alt || "").replace(/\s+/g, " ").trim();
        if (alt) posts.push(`${tipo(a.getAttribute("href"))} | ${alt.slice(0, 160)}`);
      });

    const blocks = [...document.querySelectorAll("main p, article p, section p, p, li")]
      .filter(visible)
      .map((p) => (p.innerText || "").replace(/\s+/g, " ").trim())
      .filter((t) => t.length > 40);

    return {
      resumo: [
        `url: ${location.host}${location.pathname}`,
        `titulo: ${clean(document.title)}`,
        `descricao: ${clean(meta("description") || meta("og:description"))}`,
        `og: ${clean(meta("og:title"))} | imagem ${meta("og:image") ? "sim" : "nao"}`,
        `idioma: ${document.documentElement.lang || "?"} | canonical: ${(document.querySelector('link[rel="canonical"]') || {}).href ? "sim" : "nao"}`,
        `numeros: ${counts.join(" ; ") || "nenhum visivel"}`,
        `chamadas: ${ctaTop.join(" ; ")}`,
        `redes: ${social.length} | links externos: ${new Set(external).size}`,
        `imagens: ${imgs.length} (sem alt: ${noAlt}) | dados estruturados: ${jsonld.join(",") || "nenhum"}`,
        `posts visiveis: ${posts.length} | blocos de texto: ${blocks.length}`,
      ].join("\n"),
      headings: hTree,
      posts,
      text: [...new Set(blocks)],
      social,
    };
  };

  const state = { data: null, pages: [], routePages: [], content: null };

  const contentPart = (key, n) => {
    if (!state.content) state.content = buildContent();
    const pages = paginate(state.content[key].map((s) => s.slice(0, 400)));
    return pages[n] ? `[${n + 1}/${pages.length}]\n${pages[n]}` : "fim";
  };

  const refresh = () => {
    state.content = null;
    state.data = build();
    state.pages = paginate(state.data.items.map(line));
    state.routePages = paginate(state.data.routes);
    const d = state.data;
    return [
      `site-map ${location.host}${location.pathname}`,
      `titulo: ${clean(document.title)}`,
      `elementos: ${d.items.length} em ${state.pages.length} paginas | rotas: ${d.routes.length} em ${state.routePages.length} paginas`,
      `secoes: ${d.headings.slice(0, 8).join(" ; ")}`,
      `formato: indice|papel|rotulo|seletor|flags (off: desabilitado, fora: fora da tela, oculto: campo de arquivo)`,
      `use __siteMap.find("texto"), .routes(0), .open("/rota/"), .locate(i), .content()`,
    ].join("\n");
  };

  window.__siteMap = {
    refresh,
    page: (n = 0) => state.pages[n] ? `[${n + 1}/${state.pages.length}]\n${state.pages[n]}` : "fim",
    routes: (n = 0) => state.routePages[n] ? `[${n + 1}/${state.routePages.length}]\n${state.routePages[n]}` : "sem rotas",
    headings: () => state.data.headings.join("\n").slice(0, PAGE_CHARS),
    find: (text) => {
      const t = text.toLowerCase();
      const hits = state.data.items
        .map((it, i) => [it, i])
        .filter(([it]) => (it.label + " " + it.sel).toLowerCase().includes(t))
        .map(([it, i]) => line(it, i));
      return hits.length ? paginate(hits)[0] : `nada com "${text}"`;
    },
    // rola até o elemento e devolve o centro em pixels CSS da janela
    locate: (i) => {
      const it = state.data.items[i];
      if (!it || !it.el.isConnected) return "elemento sumiu, rode __siteMap.refresh()";
      it.el.scrollIntoView({ block: "center" });
      const r = it.el.getBoundingClientRect();
      return `${i}|${it.label}|x ${Math.round(r.left + r.width / 2)} y ${Math.round(r.top + r.height / 2)}|janela ${innerWidth} por ${innerHeight}`;
    },
    el: (i) => state.data.items[i] && state.data.items[i].el,
    // vai para uma rota interna clicando no link da própria página: em sites de
    // página única (Instagram, Facebook, LinkedIn) não recarrega e o mapa continua vivo
    open: (path) => {
      const a = [...document.querySelectorAll("a[href]")].find(
        (x) => x.href.startsWith(location.origin) && x.href.slice(location.origin.length).split("?")[0] === path
      );
      if (!a) return `rota ${path} nao tem link nesta pagina; use a navegacao do navegador e envie o script de novo`;
      a.click();
      return `abrindo ${path}; espere carregar e chame __siteMap.refresh()`;
    },
    // modo conteúdo
    content: () => { state.content = buildContent(); return state.content.resumo; },
    outline: (n = 0) => contentPart("headings", n),
    posts: (n = 0) => contentPart("posts", n),
    text: (n = 0) => contentPart("text", n),
    social: (n = 0) => contentPart("social", n),
  };

  return refresh();
})();
