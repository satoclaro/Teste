/* ===== Configuração ===== */
const ADM_PASSWORD = "2103";
const CONTACT_EMAIL = ""; // coloque seu e-mail aqui para o formulário de contato funcionar

const LINKS = [
  ["Sato Gamer", "https://sato.gamer.gd/?i=1"],
  ["Claro Estoque", "https://satoclaro.github.io/Claro-Estoque/"],
  ["Claro Estoque 2", "https://satoclaro.github.io/Claro-Estoque2/"],
  ["Claro Estoque Timão", "https://satoclaro.github.io/Claro-Estoque-Timao/"],
  ["Equipamentos", "https://satoclaro.github.io/Equipamentos-/"],
  ["Tivit", "https://satoclaro.github.io/Tivit/"],
  ["Guizzi", "https://satoclaro.github.io/Guizzi/"],
  ["GitHub: Teste", "https://github.com/satoclaro/Teste"],
  ["Links", "https://satoclaro.github.io/Links/"],
  ["Estoque (Vercel)", "https://estoque-sooty-kappa.vercel.app/"],
  ["Estoque 2 (Vercel)", "https://estoque2-gules.vercel.app/"],
  ["Worker 1", "https://misty-mud-b749.satoclaro78.workers.dev/"],
  ["Worker 2", "https://noisy-mode-01d5.satoclaro78.workers.dev/"]
];

const TRABALHO = [
  ["Claro Estoque", "https://satoclaro.github.io/Claro-Estoque/"],
  ["Claro Estoque 2", "https://satoclaro.github.io/Claro-Estoque2/"],
  ["Equipamentos", "https://satoclaro.github.io/Equipamentos-/"],
  ["Tivit", "https://satoclaro.github.io/Tivit/"]
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ===== Links (fixos + adicionados no ADM) ===== */
function loadCustom() {
  try { return JSON.parse(localStorage.getItem("customLinks") || "[]"); }
  catch { return []; }
}
function saveCustom(list) {
  try { localStorage.setItem("customLinks", JSON.stringify(list)); } catch {}
}
function linkCard([name, url]) {
  const a = document.createElement("a");
  a.className = "block link";
  a.href = url; a.target = "_blank"; a.rel = "noopener";
  const h = document.createElement("h3"); h.textContent = name;
  const s = document.createElement("small"); s.textContent = url;
  a.append(h, s);
  return a;
}
function renderLinks() {
  const custom = loadCustom();
  const fill = (id, base, target) => {
    const box = $(id);
    box.replaceChildren(...base.map(linkCard),
      ...custom.filter(c => c.target === target).map(c => linkCard([c.name, c.url])));
  };
  fill("#grid-links", LINKS, "links");
  fill("#grid-trabalho", TRABALHO, "trabalho");
  renderCustomList();
}

/* ===== Carrossel aleatório (muda a cada visualização) ===== */
const FALLBACKS = [
  "linear-gradient(135deg,#ff3d57,#1b2130)",
  "linear-gradient(135deg,#4da3ff,#141821)",
  "linear-gradient(135deg,#7b61ff,#0b0d12)",
  "linear-gradient(135deg,#00c9a7,#141821)"
];
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function buildCarousel(el) {
  const section = el.dataset.section;
  const token = Math.random().toString(36).slice(2, 8); // novo a cada carregamento
  const urls = shuffle(Array.from({ length: 6 }, (_, i) =>
    `https://picsum.photos/seed/${section}-${token}-${i}/1200/500`));

  const slides = urls.map((u, i) => {
    const d = document.createElement("div");
    d.className = "slide";
    d.style.backgroundImage = `url("${u}"), ${FALLBACKS[i % FALLBACKS.length]}`;
    el.append(d);
    return d;
  });

  const tag = document.createElement("span");
  tag.className = "tag"; tag.textContent = section;
  const prev = Object.assign(document.createElement("button"), { className: "arrow prev", textContent: "‹", ariaLabel: "Anterior" });
  const next = Object.assign(document.createElement("button"), { className: "arrow next", textContent: "›", ariaLabel: "Próxima" });
  const dots = document.createElement("div"); dots.className = "dots";
  const dotEls = slides.map((_, i) => {
    const d = document.createElement("i");
    d.onclick = () => go(i); dots.append(d); return d;
  });
  el.append(tag, prev, next, dots);

  let cur = Math.floor(Math.random() * slides.length), timer;
  function go(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("on", k === cur));
    dotEls.forEach((s, k) => s.classList.toggle("on", k === cur));
    clearInterval(timer);
    timer = setInterval(() => go(cur + 1), 4500 + Math.random() * 1500);
  }
  prev.onclick = () => go(cur - 1);
  next.onclick = () => go(cur + 1);
  go(cur);
}

/* ===== ADM com senha ===== */
function setAdm(open) {
  $("#adm-lock").hidden = open;
  $("#adm-panel").hidden = !open;
}
function renderCustomList() {
  const ul = $("#custom-list");
  const list = loadCustom();
  if (!list.length) {
    const li = document.createElement("li");
    li.textContent = "Nenhum link adicionado.";
    ul.replaceChildren(li);
    return;
  }
  ul.replaceChildren(...list.map((c, i) => {
    const li = document.createElement("li");
    const t = document.createElement("span");
    t.textContent = `${c.name} (${c.target})`;
    const b = document.createElement("button");
    b.textContent = "Remover";
    b.onclick = () => {
      const l = loadCustom(); l.splice(i, 1); saveCustom(l); renderLinks();
    };
    li.append(t, b);
    return li;
  }));
}
function initAdm() {
  let open = false;
  try { open = sessionStorage.getItem("adm") === "1"; } catch {}
  setAdm(open);

  $("#adm-form").addEventListener("submit", e => {
    e.preventDefault();
    if ($("#adm-pass").value === ADM_PASSWORD) {
      try { sessionStorage.setItem("adm", "1"); } catch {}
      $("#adm-msg").textContent = "";
      $("#adm-pass").value = "";
      setAdm(true);
    } else {
      $("#adm-msg").textContent = "Senha incorreta.";
      $("#adm-pass").select();
    }
  });
  $("#adm-logout").onclick = () => {
    try { sessionStorage.removeItem("adm"); } catch {}
    setAdm(false);
  };
  $("#link-form").addEventListener("submit", e => {
    e.preventDefault();
    const list = loadCustom();
    list.push({ name: $("#lk-name").value.trim(), url: $("#lk-url").value.trim(), target: $("#lk-target").value });
    saveCustom(list);
    e.target.reset();
    renderLinks();
  });
}

/* ===== Contato (mailto) ===== */
function initContact() {
  $("#contact-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!CONTACT_EMAIL) { alert("Defina CONTACT_EMAIL no script.js para ativar o envio."); return; }
    const subject = encodeURIComponent("Contato pelo site - " + $("#ct-name").value);
    const body = encodeURIComponent($("#ct-msg").value);
    location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  });
}

/* ===== Menu ativo ao rolar ===== */
function initNav() {
  const links = $$("#nav a");
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  $$("main section").forEach(s => obs.observe(s));
}

/* ===== Início ===== */
$$(".carousel").forEach(buildCarousel);
renderLinks();
initAdm();
initContact();
initNav();
