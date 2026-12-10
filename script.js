// Construye la página a partir de datos.js
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

$("#autor").innerHTML = `${AUTOR}<br>Docente: ${DOCENTE} · ${CURSO} - ${SECCION}`;
$("#conclusion").textContent = CONCLUSION;

// ---------- Pestañas ----------
const tabs = $("#tabs"), main = $("#contenido");
UNIDADES.forEach((u, i) => {
  const b = el("button", "tab", `Unidad ${u.id}`);
  b.onclick = () => mostrar(i);
  tabs.appendChild(b);
});

function mostrar(i) {
  [...tabs.children].forEach((b, j) => b.classList.toggle("activa", i === j));
  const u = UNIDADES[i];
  document.documentElement.style.setProperty("--acento", u.color);
  main.innerHTML = "";
  const sec = el("section", "unidad");
  sec.appendChild(el("h2", "", `Unidad ${u.id}: ${u.titulo}`));
  sec.appendChild(el("p", "resumen", u.resumen));

  sec.appendChild(el("h3", "", "Herramientas"));
  const h = el("div", "herramientas");
  u.herramientas.forEach(t => h.appendChild(el("span", "chip", t)));
  sec.appendChild(h);

  sec.appendChild(el("h3", "", "Conceptos clave"));
  const grid = el("div", "tarjetas");
  u.conceptos.forEach(([t, d]) => {
    const f = el("div", "flip", `<div class="flip-in"><div class="cara frente">${t}</div><div class="cara dorso">${d}</div></div>`);
    f.onclick = () => f.classList.toggle("volteada");
    grid.appendChild(f);
  });
  sec.appendChild(grid);
  sec.appendChild(el("p", "ayuda", "Toca una tarjeta para ver la explicación."));

  if (u.pasos) {
    sec.appendChild(el("h3", "", "Pasos para armar un dashboard"));
    const ol = el("ol", "pasos");
    u.pasos.forEach(p => ol.appendChild(el("li", "", p)));
    sec.appendChild(ol);
  }
  if (u.codigo) {
    sec.appendChild(el("h3", "", "Ejemplo de código"));
    sec.appendChild(el("pre", "", `<code>${esc(u.codigo)}</code>`));
  }

  sec.appendChild(el("h3", "", "Pruébalo"));
  const d = el("div", "demo");
  sec.appendChild(d);
  DEMOS[u.demo](d);
  main.appendChild(sec);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Demos ----------
const DEMOS = {};

// Unidad 1: función con if
DEMOS.igv = d => {
  d.innerHTML = `<div class="demo-fila">
    <label>Monto: <input id="m" type="number" value="1000" min="0" style="width:100px"></label>
    <label>Moneda: <select id="mo"><option value="PEN">Soles</option><option value="USD">Dólares</option></select></label>
    <button class="btn" id="go">Ejecutar</button></div>
    <div class="salida" id="out"></div>`;
  const run = () => {
    let m = parseFloat($("#m").value) || 0;
    const usd = $("#mo").value === "USD";
    if (usd) m *= 3.75;
    const total = m + m * 0.18;
    $("#out").textContent = `>>> calcular_total(${$("#m").value || 0}, "${$("#mo").value}")\n${total.toFixed(2)}`;
  };
  $("#go").onclick = run; run();
};

// Unidad 2: limpieza interactiva
DEMOS.pandas = d => {
  const base = [
    { Producto: "Laptop", Marca: "HP", Cantidad: 5, Precio: 2500 },
    { Producto: "Mouse", Marca: "Logitech", Cantidad: null, Precio: 50 },
    { Producto: "Teclado", Marca: "Logitech", Cantidad: 8, Precio: 90 },
    { Producto: "Laptop", Marca: "HP", Cantidad: 5, Precio: 2500 },
    { Producto: "Monitor", Marca: "Dell", Cantidad: 3, Precio: 900 }
  ];
  let datos = base.map(f => ({ ...f }));
  d.innerHTML = `<div class="demo-fila">
    <button class="btn sec" data-a="fillna">fillna(0)</button>
    <button class="btn sec" data-a="dups">drop_duplicates()</button>
    <button class="btn sec" data-a="col">Crear columna Ingreso</button>
    <button class="btn sec" data-a="grp">groupby("Marca")</button>
    <button class="btn" data-a="reset">Reiniciar</button></div>
    <div class="tabla-wrap" id="tb"></div><p class="ayuda" id="msg"></p>`;
  const pintar = (rows, msg) => {
    const cols = Object.keys(rows[0]);
    $("#tb").innerHTML = "<table><tr>" + cols.map(c => `<th>${c}</th>`).join("") + "</tr>" +
      rows.map(r => "<tr>" + cols.map(c => r[c] === null ? `<td class="nulo">NaN</td>` : `<td>${r[c]}</td>`).join("") + "</tr>").join("") + "</table>";
    $("#msg").textContent = msg || "Hay un valor nulo (NaN) y una fila repetida. Prueba los botones.";
  };
  d.querySelectorAll("button").forEach(b => b.onclick = () => {
    const a = b.dataset.a;
    if (a === "reset") { datos = base.map(f => ({ ...f })); pintar(datos); }
    if (a === "fillna") { datos.forEach(r => { if (r.Cantidad === null) r.Cantidad = 0; }); pintar(datos, "Los nulos de Cantidad ahora valen 0."); }
    if (a === "dups") { const v = new Set(); datos = datos.filter(r => { const k = JSON.stringify(r); if (v.has(k)) return false; v.add(k); return true; }); pintar(datos, "Se eliminó la fila duplicada."); }
    if (a === "col") { datos.forEach(r => r.Ingreso = r.Cantidad === null ? null : r.Cantidad * r.Precio); pintar(datos, 'df["Ingreso"] = df["Cantidad"] * df["Precio"]'); }
    if (a === "grp") {
      const s = {}; datos.forEach(r => s[r.Marca] = (s[r.Marca] || 0) + (r.Cantidad || 0));
      pintar(Object.entries(s).map(([Marca, Cantidad]) => ({ Marca, Cantidad })), "Cantidad total por marca.");
    }
  });
  pintar(datos);
};

// Unidad 3: gráficos dibujados en canvas
DEMOS.graficos = d => {
  const cats = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"], vals = [12, 19, 14, 25, 22, 30];
  d.innerHTML = `<div class="demo-fila">
    <button class="btn sec" data-t="bar">plt.bar</button>
    <button class="btn sec" data-t="line">plt.plot</button>
    <button class="btn sec" data-t="pie">plt.pie</button></div>
    <canvas id="cv" width="640" height="320"></canvas>
    <p class="ayuda">Ventas de ejemplo (miles de soles). Cambia el tipo de gráfico y mira cuál cuenta mejor la historia.</p>`;
  const cv = $("#cv"), c = cv.getContext("2d");
  const acento = () => getComputedStyle(document.documentElement).getPropertyValue("--acento").trim();
  const txt = () => getComputedStyle(document.body).color;
  function dibujar(t) {
    c.clearRect(0, 0, 640, 320); c.font = "13px system-ui"; c.fillStyle = txt(); c.strokeStyle = txt();
    const L = 50, B = 280, W = 560, H = 240, max = 35, paso = W / vals.length;
    if (t !== "pie") {
      c.globalAlpha = .2; for (let i = 0; i <= 5; i++) { const y = B - H * i / 5; c.beginPath(); c.moveTo(L, y); c.lineTo(L + W, y); c.stroke(); c.globalAlpha = 1; c.fillText(i * 7, 15, y + 4); c.globalAlpha = .2; } c.globalAlpha = 1;
      cats.forEach((n, i) => c.fillText(n, L + paso * i + paso / 2 - 10, B + 18));
    }
    c.fillStyle = acento();
    if (t === "bar") vals.forEach((v, i) => c.fillRect(L + paso * i + 12, B - H * v / max, paso - 24, H * v / max));
    if (t === "line") {
      c.strokeStyle = acento(); c.lineWidth = 3; c.beginPath();
      vals.forEach((v, i) => { const x = L + paso * i + paso / 2, y = B - H * v / max; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke();
      vals.forEach((v, i) => { c.beginPath(); c.arc(L + paso * i + paso / 2, B - H * v / max, 5, 0, 7); c.fill(); });
    }
    if (t === "pie") {
      const tot = vals.reduce((a, b) => a + b, 0); let ang = -Math.PI / 2;
      vals.forEach((v, i) => {
        const a = v / tot * Math.PI * 2; c.fillStyle = `hsl(${(i * 55 + 210) % 360},65%,55%)`;
        c.beginPath(); c.moveTo(320, 160); c.arc(320, 160, 130, ang, ang + a); c.fill();
        const m = ang + a / 2; c.fillStyle = "#fff"; c.fillText(cats[i], 320 + Math.cos(m) * 88 - 9, 160 + Math.sin(m) * 88 + 4); ang += a;
      });
    }
  }
  d.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { d.querySelectorAll("[data-t]").forEach(x => x.classList.remove("activo")); b.classList.add("activo"); dibujar(b.dataset.t); });
  d.querySelector('[data-t="bar"]').click();
};

// Unidad 4: mini dashboard con filtro
DEMOS.dashboard = d => {
  const ventas = [
    { suc: "Lima", prod: "Laptops", v: 5200 }, { suc: "Lima", prod: "Mouse", v: 800 }, { suc: "Lima", prod: "Monitores", v: 2900 },
    { suc: "Cusco", prod: "Laptops", v: 3100 }, { suc: "Cusco", prod: "Mouse", v: 450 }, { suc: "Cusco", prod: "Monitores", v: 1700 },
    { suc: "Piura", prod: "Laptops", v: 2400 }, { suc: "Piura", prod: "Mouse", v: 600 }, { suc: "Piura", prod: "Monitores", v: 1300 }
  ];
  d.innerHTML = `<div class="demo-fila"><label>Filtro sucursal: <select id="f"><option>Todas</option><option>Lima</option><option>Cusco</option><option>Piura</option></select></label></div>
    <div class="kpis" id="k"></div><div id="b"></div>`;
  const pintar = () => {
    const s = $("#f").value, f = ventas.filter(x => s === "Todas" || x.suc === s);
    const tot = f.reduce((a, x) => a + x.v, 0), por = {};
    f.forEach(x => por[x.prod] = (por[x.prod] || 0) + x.v);
    const mejor = Object.entries(por).sort((a, b) => b[1] - a[1])[0];
    $("#k").innerHTML = `<div class="kpi"><span>Ventas totales</span><b>S/ ${tot.toLocaleString("es-PE")}</b></div>
      <div class="kpi"><span>Producto líder</span><b>${mejor[0]}</b></div>
      <div class="kpi"><span>Registros</span><b>${f.length}</b></div>`;
    const mx = Math.max(...Object.values(por));
    $("#b").innerHTML = Object.entries(por).map(([n, v]) => `<div class="barra-fila"><span class="nom">${n}</span><div class="barra" style="width:${v / mx * 60}%"></div><span class="val">${v.toLocaleString("es-PE")}</span></div>`).join("");
  };
  $("#f").onchange = pintar; pintar();
};

mostrar(0);
