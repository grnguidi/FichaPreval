// ------------------------------------------------------------------ PDF de verdade, gerado aqui mesmo (sem window.print)
// No iPhone, o app na Tela de Início não tem impressão: window.print() não faz nada. Este módulo monta um arquivo .pdf
// a partir da folha de impressão (as mesmas seções e tabelas) e entrega pelo menu Compartilhar (Salvar em Arquivos,
// Imprimir, mandar no chat) ou como download. Usa as fontes padrão do PDF (Helvetica e Times), sem nada da internet.
const PDF_LARG = {"Helvetica":[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,761,556,0,222,556,333,1000,556,556,333,1000,667,333,1000,0,611,0,0,222,222,333,333,350,556,1000,333,1000,500,333,944,0,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],"Helvetica-Bold":[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,761,556,0,278,556,500,1000,556,556,333,1000,667,333,1000,0,611,0,0,278,278,500,500,350,556,1000,333,1000,556,333,944,0,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],"Times-Bold":[250,333,555,500,500,1000,833,278,333,333,500,570,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,570,570,570,500,930,722,667,722,722,667,611,778,778,389,500,778,667,944,722,778,611,778,722,556,667,722,722,1000,722,722,667,333,278,333,581,500,333,500,556,444,556,444,333,500,556,278,333,556,278,833,556,500,556,556,444,389,333,556,500,722,500,500,444,394,220,394,520,761,500,0,333,500,500,1000,500,500,333,1000,556,333,1000,0,667,0,0,333,333,500,500,350,500,1000,333,1000,389,333,722,0,444,722,250,333,500,500,500,500,220,500,333,747,300,500,570,333,747,333,400,570,300,300,333,556,540,250,333,300,330,500,750,750,750,500,722,722,722,722,722,722,1000,722,667,667,667,667,389,389,389,389,722,722,778,778,778,778,778,570,778,722,722,722,722,722,611,556,500,500,500,500,500,500,722,444,444,444,444,444,278,278,278,278,500,556,500,500,500,500,500,570,500,556,556,556,556,500,556,500],"Times-Roman":[250,333,408,500,500,833,778,180,333,333,500,564,250,333,250,278,500,500,500,500,500,500,500,500,500,500,278,278,564,564,564,444,921,722,667,667,722,611,556,722,722,333,389,722,611,889,722,722,556,722,667,556,611,722,722,944,722,722,611,333,278,333,469,500,333,444,500,444,500,444,333,500,500,278,278,500,278,778,500,500,500,500,333,389,278,500,500,722,500,500,444,480,200,480,541,761,500,0,333,500,444,1000,500,500,333,1000,556,333,889,0,611,0,0,333,333,444,444,350,500,1000,333,980,389,333,722,0,444,722,250,333,500,500,500,500,200,500,333,760,276,500,564,333,760,333,400,564,300,300,333,500,453,250,333,300,310,500,750,750,750,444,722,722,722,722,722,722,889,667,611,611,611,611,333,333,333,333,722,722,722,722,722,722,722,564,722,722,722,722,722,722,556,500,444,444,444,444,444,444,667,444,444,444,444,444,278,278,278,278,500,500,500,500,500,500,500,564,500,500,500,500,500,500,500,500]};
const PDF_FONTE = { n: ["F1", "Helvetica"], b: ["F2", "Helvetica-Bold"], t: ["F3", "Times-Bold"], r: ["F4", "Times-Roman"] };
const CP1252 = { "€": 128, "‚": 130, "ƒ": 131, "„": 132, "…": 133, "†": 134, "‡": 135, "ˆ": 136, "‰": 137, "Š": 138, "‹": 139, "Œ": 140, "Ž": 142,
  "‘": 145, "’": 146, "“": 147, "”": 148, "•": 149, "–": 150, "—": 151, "˜": 152, "™": 153, "š": 154, "›": 155, "œ": 156, "ž": 158, "Ÿ": 159 };
const PDF_TROCA = { "−": "-", "✔": "x", "✓": "x", "✗": "x", "✘": "x", "✠": "+", "→": "->", "←": "<-", "≥": ">=", "≤": "<=", "≈": "~", "✦": "*", "★": "*", "☆": "*", "◀": "<", "▶": ">", " ": " ", " ": " ", " ": " " };
// texto em bytes WinAnsi (o que as fontes padrão do PDF entendem); emojis e símbolos sem equivalente somem
function winAnsi(s) {
  let o = "";
  for (const ch of String(s).normalize("NFC")) {
    const t = PDF_TROCA[ch]; if (t !== undefined) { o += t; continue; }
    if (ch === "\n") { o += ch; continue; }
    const c = ch.codePointAt(0);
    if (c >= 32 && c < 127) o += ch; else if (c >= 160 && c < 256) o += String.fromCharCode(c); else if (CP1252[ch]) o += String.fromCharCode(CP1252[ch]);
  }
  return o.replace(/ {2,}/g, " ").replace(/ *\n */g, "\n");
}
const largura = (s, f, tam) => { const w = PDF_LARG[PDF_FONTE[f][1]]; let t = 0; for (let i = 0; i < s.length; i++) t += w[s.charCodeAt(i) - 32] || 500; return t * tam / 1000; };
// quebra em linhas que cabem em w (as palavras longas demais são cortadas)
function quebrar(s, f, tam, w) {
  const linhas = [];
  for (const par of s.split("\n")) {
    let atual = "";
    for (let pal of par.split(" ")) {
      while (largura(pal, f, tam) > w && pal.length > 1) {   // palavra maior que a coluna
        let k = pal.length; while (k > 1 && largura(pal.slice(0, k), f, tam) > w) k--;
        if (atual) { linhas.push(atual); atual = ""; }
        linhas.push(pal.slice(0, k)); pal = pal.slice(k);
      }
      const tent = atual ? atual + " " + pal : pal;
      if (largura(tent, f, tam) <= w || !atual) atual = tent; else { linhas.push(atual); atual = pal; }
    }
    linhas.push(atual);
  }
  return linhas;
}
const rgb = (hex) => { const h = hex.replace("#", ""); return [0, 2, 4].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255).toFixed(3)).join(" "); };
const COR = { papel: "#f3ead3", tinta: "#2a2118", vinho: "#6b1f2a", ouro: "#b08a3e", chumbo: "#3b3a40", claro: "#e6d8b4", sub: "#6b5d48" };
const pdfEsc = (s) => s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

class FolhaPDF {
  constructor(rodape) { this.W = 595.28; this.H = 841.89; this.M = 40; this.pgs = []; this.img = null; this.rodape = rodape; this.nova(); }
  get L() { return this.W - 2 * this.M; }
  nova() {
    this.c = []; this.pgs.push(this.c); this.y = this.H - this.M - 6;
    const { W, H } = this;
    this.ret(0, 0, W, H, COR.papel);
    this.ret(18, 18, W - 36, H - 36, null, COR.ouro, 1.6); this.ret(23, 23, W - 46, H - 46, null, COR.chumbo, 0.6);
    for (const [x, y] of [[18, 18], [W - 18, 18], [18, H - 18], [W - 18, H - 18]]) this.ret(x - 4, y - 4, 8, 8, COR.vinho, COR.ouro, 0.8);
  }
  ret(x, y, w, h, fundo, borda, lw = 0.5) {
    const op = fundo && borda ? "B" : fundo ? "f" : "S";
    this.c.push(`${fundo ? rgb(fundo) + " rg " : ""}${borda ? rgb(borda) + " RG " + lw + " w " : ""}${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${op}`);
  }
  linha(x1, y1, x2, y2, cor, lw = 0.5) { this.c.push(`${rgb(cor)} RG ${lw} w ${x1.toFixed(2)} ${y1.toFixed(2)} m ${x2.toFixed(2)} ${y2.toFixed(2)} l S`); }
  txt(x, y, s, f = "n", tam = 9, cor = COR.tinta) { if (s) this.c.push(`BT /${PDF_FONTE[f][0]} ${tam} Tf ${rgb(cor)} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${pdfEsc(s)}) Tj ET`); }
  cabe(h) { if (this.y - h < this.M + 18) { this.nova(); return false; } return true; }
  paragrafo(s, f = "n", tam = 9, cor = COR.tinta, rec = 0) {
    const ls = quebrar(winAnsi(s), f, tam, this.L - rec), alt = tam * 1.3;
    for (const l of ls) { this.cabe(alt); this.y -= alt; this.txt(this.M + rec, this.y + 2, l, f, tam, cor); }
    this.y -= 3;
  }
  titulo(nome, sub, foto) {
    const lado = foto ? 72 : 0, w = this.L - (lado ? lado + 10 : 0);
    const topo = this.y;
    const ls = quebrar(winAnsi(nome), "t", 24, w);
    for (const l of ls) { this.y -= 26; this.txt(this.M, this.y, l, "t", 24, COR.vinho); }
    this.y -= 4; this.linha(this.M, this.y, this.M + w, this.y, COR.ouro, 1.2); this.y -= 2;
    for (const s of sub) for (const l of quebrar(winAnsi(s), "n", 9.5, w)) { this.y -= 12.5; this.txt(this.M, this.y, l, "n", 9.5); }
    if (foto) {
      this.img = foto; const x = this.W - this.M - lado, y = topo - lado;
      this.ret(x - 2.5, y - 2.5, lado + 5, lado + 5, null, COR.ouro, 1.4);
      this.c.push(`q ${lado} 0 0 ${lado} ${x.toFixed(2)} ${y.toFixed(2)} cm /Im1 Do Q`);
      this.y = Math.min(this.y, y - 4);
    }
    this.y -= 8;
  }
  secao(nome) {
    if (!this.cabe(46)) this.y -= 2;   // título nunca fica sozinho no pé da página
    this.y -= 22; const s = winAnsi(nome).toUpperCase(), w = largura(s, "t", 11.5) + 28;
    this.linha(this.M, this.y + 8, this.M + this.L, this.y + 8, COR.ouro, 0.8);
    this.ret(this.M + 8, this.y, w, 16, COR.vinho, COR.ouro, 0.8);
    this.txt(this.M + 22, this.y + 4.5, s, "t", 11.5, "#f6ecd2");
    this.y -= 6;
  }
  janelas(itens) {
    const n = itens.length, gap = 6, w = (this.L - gap * (n - 1)) / n, h = 50;
    this.cabe(h + 6); this.y -= h;
    itens.forEach(([rot, val, sub, cor], i) => {
      const x = this.M + i * (w + gap);
      this.ret(x, this.y, w, h, "#faf4e4", COR.chumbo, 0.6);
      this.ret(x, this.y + h - 13, w, 13, cor || COR.chumbo);
      const r = winAnsi(rot), v = winAnsi(val), sb = winAnsi(sub);
      this.txt(x + (w - largura(r, "b", 7.5)) / 2, this.y + h - 9.5, r, "b", 7.5, "#ffffff");
      let tam = 15; while (tam > 8 && largura(v, "t", tam) > w - 6) tam--;
      this.txt(x + (w - largura(v, "t", tam)) / 2, this.y + 16, v, "t", tam, COR.tinta);
      let ts = 6.5; while (ts > 4.5 && largura(sb, "n", ts) > w - 4) ts -= 0.5;
      this.txt(x + (w - largura(sb, "n", ts)) / 2, this.y + 5, sb, "n", ts, COR.sub);
    });
    this.y -= 8;
  }
  tabela(cab, linhas) {
    const tam = 8, pad = 3, n = Math.max(cab.length, ...linhas.map((l) => l.length));
    cab = cab.map(winAnsi); linhas = linhas.map((l) => l.map(winAnsi));
    const nat = [], min = [];
    for (let j = 0; j < n; j++) {
      const cel = [[cab[j] || "", "b"], ...linhas.map((l) => [l[j] || "", "n"])];
      nat[j] = Math.min(240, Math.max(14, ...cel.map(([s, f]) => largura(s, f, tam)))) + 2 * pad;
      min[j] = Math.max(14, ...cel.map(([s, f]) => Math.max(0, ...s.split(" ").map((p) => Math.min(largura(p, f, tam), 70))))) + 2 * pad;
    }
    const L = this.L, sn = nat.reduce((a, b) => a + b, 0), sm = min.reduce((a, b) => a + b, 0);
    const col = sn <= L ? nat.map((x) => x * L / sn) : sm >= L ? min.map((x) => x * L / sm) : min.map((m, j) => m + (nat[j] - m) * (L - sm) / (sn - sm));
    const desenhaLinha = (l, f, fundo) => {
      const cels = col.map((w, j) => quebrar(l[j] || "", f, tam, w - 2 * pad));
      const h = Math.max(...cels.map((c) => c.length)) * tam * 1.25 + 2 * pad;
      this.y -= h;
      let x = this.M;
      col.forEach((w, j) => {
        this.ret(x, this.y, w, h, fundo, COR.chumbo, 0.4);
        cels[j].forEach((t, k) => this.txt(x + pad, this.y + h - pad - (k + 1) * tam * 1.25 + 2.2, t, f, tam, f === "b" ? "#f6ecd2" : COR.tinta));
        x += w;
      });
      return h;
    };
    const altura = (l, f) => Math.max(...col.map((w, j) => quebrar(l[j] || "", f, tam, w - 2 * pad).length)) * tam * 1.25 + 2 * pad;
    const hc = altura(cab, "b");
    this.cabe(hc + altura(linhas[0] || [], "n"));
    desenhaLinha(cab, "b", COR.chumbo);
    linhas.forEach((l, i) => {
      if (this.y - altura(l, "n") < this.M + 18) { this.nova(); desenhaLinha(cab, "b", COR.chumbo); }
      desenhaLinha(l, "n", i % 2 ? "#efe3c6" : "#f8f1de");
    });
    this.y -= 7;
  }
  // monta o arquivo: objetos, xref e trailer (texto Latin-1; a foto JPEG vai como bytes)
  arquivo() {
    const total = this.pgs.length;
    this.pgs.forEach((c, i) => {
      this.c = c; const s = winAnsi(`${this.rodape} · folha ${i + 1} de ${total}`);
      this.linha(this.M, 34, this.W - this.M, 34, COR.ouro, 0.6);
      this.txt((this.W - largura(s, "r", 8)) / 2, 25, s, "r", 8, COR.sub);
    });
    const objs = [];
    const add = (s) => { objs.push(s); return objs.length; };
    const cat = add(""), arv = add("");
    const fontes = Object.values(PDF_FONTE).map(([id, nome]) => [id, add(`<< /Type /Font /Subtype /Type1 /BaseFont /${nome} /Encoding /WinAnsiEncoding >>`)]);
    let imRef = 0;
    if (this.img) imRef = add(`<< /Type /XObject /Subtype /Image /Width ${this.img.w} /Height ${this.img.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${this.img.bytes.length} >>\nstream\n${this.img.bytes}\nendstream`);
    const res = `<< /Font << ${fontes.map(([id, r]) => `/${id} ${r} 0 R`).join(" ")} >>${imRef ? ` /XObject << /Im1 ${imRef} 0 R >>` : ""} >>`;
    const kids = this.pgs.map((c) => {
      const s = c.join("\n"), cont = add(`<< /Length ${s.length} >>\nstream\n${s}\nendstream`);
      return add(`<< /Type /Page /Parent ${arv} 0 R /MediaBox [0 0 ${this.W} ${this.H}] /Resources ${res} /Contents ${cont} 0 R >>`);
    });
    objs[cat - 1] = `<< /Type /Catalog /Pages ${arv} 0 R >>`;
    objs[arv - 1] = `<< /Type /Pages /Kids [${kids.map((k) => k + " 0 R").join(" ")}] /Count ${kids.length} >>`;
    let out = "%PDF-1.4\n%\xe2\xe3\xcf\xd3\n";
    const pos = [];
    objs.forEach((o, i) => { pos.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const xref = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + pos.map((p) => String(p).padStart(10, "0") + " 00000 n \n").join("");
    out += `trailer\n<< /Size ${objs.length + 1} /Root ${cat} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
    const bytes = new Uint8Array(out.length);
    for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
    return bytes;
  }
}
// foto em JPEG (dataURL) → bytes + tamanho lido do cabeçalho SOF, sem esperar a imagem carregar
function fotoJPEG(url) {
  const m = /^data:image\/jpe?g;base64,(.+)$/.exec(url || ""); if (!m) return null;
  const b = atob(m[1]);
  for (let i = 2; i < b.length - 9;) {
    if (b.charCodeAt(i) !== 0xff) { i++; continue; }
    const t = b.charCodeAt(i + 1), len = (b.charCodeAt(i + 2) << 8) | b.charCodeAt(i + 3);
    if (t >= 0xc0 && t <= 0xc3) return { bytes: b, h: (b.charCodeAt(i + 5) << 8) | b.charCodeAt(i + 6), w: (b.charCodeAt(i + 7) << 8) | b.charCodeAt(i + 8) };
    i += 2 + len;
  }
  return null;
}
// lê a folha de impressão (o mesmo HTML do Imprimir) e desenha cada parte no PDF
function gerarPDF() {
  const div = document.createElement("div"); div.innerHTML = folhaImpressao();
  const raiz = div.querySelector(".pg tbody td") || div;
  const texto = (el) => (el ? el.textContent : "").replace(/\s+/g, " ").trim();
  const celula = (el) => { const c = el.cloneNode(true); c.querySelectorAll("br").forEach((b) => b.replaceWith("\n")); return c.textContent.replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").trim(); };
  const doc = new FolhaPDF(`${S.identidade.nome || "Sonhador"} · Ficha Prevalecentes 3.4 · ${new Date().toLocaleDateString("pt-BR")}`);
  for (const el of raiz.children) {
    if (el.classList.contains("cab")) {
      doc.titulo(texto(el.querySelector("h1")) || "Sonhador", [...el.querySelectorAll("p")].map(celula), S.foto ? fotoJPEG(S.foto) : null);
    } else if (el.tagName === "H2") doc.secao(texto(el));
    else if (el.classList.contains("janelas")) {
      doc.janelas([...el.querySelectorAll(".jan")].map((j) => [texto(j.querySelector("b")), texto(j.querySelector("span")), texto(j.querySelector("small")), (j.getAttribute("style") || "").match(/#[0-9a-f]{6}/i)?.[0]]));
    } else if (el.tagName === "TABLE") {
      // :scope — sem ele, "tbody tr" também casa com a linha de cabeçalho (o tbody de fora, da moldura, é ancestral dela)
      const cab = [...el.querySelectorAll(":scope > thead > tr > th")].map(celula), linhas = [...el.querySelectorAll(":scope > tbody > tr")].map((tr) => [...tr.children].map(celula));
      doc.tabela(cab, linhas);
    } else {
      const s = celula(el); if (s) doc.paragrafo(s);
    }
  }
  return doc.arquivo();
}
async function entregarArquivo(bytes, nome, tipo) {
  try {
    const arq = new File([bytes], nome, { type: tipo });
    if (navigator.canShare && navigator.canShare({ files: [arq] })) { await navigator.share({ files: [arq], title: nome }); return true; }
  } catch (e) { if (e && e.name === "AbortError") return true; /* cai para o download */ }
  try {
    const url = URL.createObjectURL(new Blob([bytes], { type: tipo }));
    const a = document.createElement("a"); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    return true;
  } catch (e) { return false; }
}
A["salvar-pdf"] = async () => {
  fecharFolha();
  let bytes;
  try { bytes = gerarPDF(); } catch (e) { console.error(e); toast("Não consegui montar o PDF desta ficha."); return; }
  const nome = (S.identidade.nome || "ficha").replace(/[\\/:*?"<>|]+/g, "").trim().replace(/\s+/g, "_") + "_prevalecentes.pdf";
  if (await entregarArquivo(bytes, nome, "application/pdf")) toast(`PDF pronto: ${esc(nome)}`); else toast("Este navegador não deixou salvar o arquivo.");
};
