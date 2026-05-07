const TOOL_CONFIG = {
  merge: {
    title: 'Juntar PDF', icon: 'bx-git-merge', color: '#22c55e', multiple: true,
    description: 'Mescle e junte PDFs na ordem que desejar. Carregue os arquivos, reorganize a lista e gere um único documento final.',
    steps: ['Envie dois ou mais PDFs', 'Organize a ordem com as setas', 'Clique em juntar e baixe o arquivo'],
    accepts: '.pdf', action: 'Juntar PDFs', mode: 'client',
    options: []
  },
  split: {
    title: 'Dividir PDF', icon: 'bx-cut', color: '#38bdf8', multiple: false,
    description: 'Separe páginas específicas, intervalos ou transforme cada página do PDF em um arquivo independente.',
    steps: ['Envie um PDF', 'Informe páginas ou escolha separar tudo', 'Baixe o resultado em PDF ou ZIP'],
    accepts: '.pdf', action: 'Dividir PDF', mode: 'client',
    options: [
      {type:'select', key:'splitMode', label:'Modo de divisão', value:'ranges', choices:[['ranges','Intervalos/páginas específicas'], ['single','Cada página em PDF independente']]},
      {type:'text', key:'ranges', label:'Páginas ou intervalos', value:'1-3, 5', hint:'Ex.: 1-3, 5, 8-10'}
    ]
  },
  rotate: {
    title: 'Rodar PDF', icon: 'bx-rotate-right', color: '#f97316', multiple: true,
    description: 'Gire páginas de um ou vários PDFs de uma só vez, escolhendo o ângulo desejado.',
    steps: ['Envie um ou mais PDFs', 'Escolha o ângulo de rotação', 'Baixe os arquivos ajustados'],
    accepts: '.pdf', action: 'Rodar PDF', mode: 'client',
    options: [{type:'select', key:'degrees', label:'Ângulo', value:'90', choices:[['90','90° sentido horário'], ['180','180°'], ['270','270° sentido horário']]}]
  },
  watermark: {
    title: "Marca d'água", icon: 'bx-droplet', color: '#ec4899', multiple: true,
    description: "Escolha um texto para inserir sobre o PDF, ajustando posição, transparência e tamanho da fonte.",
    steps: ['Envie um ou mais PDFs', "Defina texto, transparência e posição", "Baixe o PDF com marca d'água"],
    accepts: '.pdf', action: "Aplicar marca d'água", mode: 'client',
    options: [
      {type:'text', key:'watermarkText', label:"Texto da marca d'água", value:'CONFIDENCIAL'},
      {type:'select', key:'position', label:'Posição', value:'center', choices:[['center','Centro'], ['top-left','Topo esquerdo'], ['top-right','Topo direito'], ['bottom-left','Inferior esquerdo'], ['bottom-right','Inferior direito']]},
      {type:'range', key:'opacity', label:'Transparência', value:'0.28', min:'0.05', max:'0.8', step:'0.01'},
      {type:'number', key:'fontSize', label:'Tamanho da fonte', value:'46'}
    ]
  }
};

const app = document.getElementById('pdfToolApp');
const toolKey = document.body.dataset.tool;
const tool = TOOL_CONFIG[toolKey] || TOOL_CONFIG.merge;
document.documentElement.style.setProperty('--tool-color', tool.color);
document.title = `${tool.title} — PDF Orbit`;
let files = [];

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  const units = ['B','KB','MB','GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, idx)).toFixed(idx ? 2 : 0)} ${units[idx]}`;
}

function render() {
  app.innerHTML = `
    <nav class="topbar">
      <a class="back-btn" href="../../index.html"><i class='bx bx-left-arrow-alt'></i> Voltar ao menu</a>
      <span class="badge"><i class='bx ${tool.icon}'></i> ${tool.title}</span>
    </nav>
    <section class="hero">
      <article class="card hero-card">
        <div>
          <span class="badge"><i class='bx bx-check-shield'></i> Funciona no navegador</span>
          <h1>${tool.title}</h1>
          <p class="lead">${tool.description}</p>
        </div>
        <div class="steps">
          ${tool.steps.map((s,i)=>`<div class="step"><b>0${i+1}</b><span>${s}</span></div>`).join('')}
        </div>
      </article>
      <article class="card upload-card">
        <label class="dropzone" id="dropzone" for="fileInput">
          <i class='bx bx-cloud-upload'></i>
          <strong>Arraste seus PDFs aqui</strong>
          <span>ou clique para selecionar ${tool.multiple ? 'um ou mais arquivos' : 'um arquivo'}</span>
          <input id="fileInput" type="file" accept="${tool.accepts}" ${tool.multiple ? 'multiple' : ''}>
        </label>
        <div class="file-list" id="fileList"></div>
        <div class="options-grid" id="optionsGrid">${renderOptions()}</div>
        <div class="actions">
          <button class="primary-btn" id="processBtn"><i class='bx bx-cog'></i> ${tool.action}</button>
          <button class="ghost-btn" id="clearBtn"><i class='bx bx-trash'></i> Limpar</button>
        </div>
        <div class="status" id="statusBox"></div>
      </article>
    </section>
    <section class="info-section">
      <article class="card info-card">
        <h2>Como esta página funciona</h2>
        <ul>
          <li>O processamento acontece no próprio navegador.</li>
          <li>Os arquivos não são enviados automaticamente para servidor.</li>
          <li>Esta versão mantém apenas ferramentas que executam completamente no front-end.</li>
        </ul>
      </article>
      <article class="card info-card">
        <h2>Bibliotecas usadas</h2>
        <p class="notice">Esta ferramenta usa PDF-lib e, quando necessário, JSZip via CDN para gerar PDFs e pacotes ZIP localmente.</p>
      </article>
    </section>
    <footer class="footer">Hagliberto Alves de Oliveira • PDF Orbit</footer>
  `;
  bindEvents();
  updateFileList();
}

function renderOptions() {
  if (!tool.options?.length) return '<div class="option full"><label>Configuração</label><input value="Usar ordem atual dos arquivos" disabled></div>';
  return tool.options.map(opt => {
    const full = opt.full ? ' full' : '';
    if (opt.type === 'select') return `<div class="option${full}"><label for="${opt.key}">${opt.label}</label><select id="${opt.key}">${opt.choices.map(([v,l])=>`<option value="${v}" ${v===opt.value?'selected':''}>${l}</option>`).join('')}</select></div>`;
    if (opt.type === 'range') return `<div class="option${full}"><label for="${opt.key}">${opt.label}</label><input id="${opt.key}" type="range" value="${opt.value}" min="${opt.min}" max="${opt.max}" step="${opt.step}"></div>`;
    return `<div class="option${full}"><label for="${opt.key}">${opt.label}</label><input id="${opt.key}" type="${opt.type}" value="${opt.value || ''}" ${opt.hint ? `placeholder="${opt.hint}"` : ''}></div>`;
  }).join('');
}

function bindEvents() {
  const input = document.getElementById('fileInput');
  const drop = document.getElementById('dropzone');
  input.addEventListener('change', e => addFiles(e.target.files));
  ['dragenter','dragover'].forEach(evt => drop.addEventListener(evt, e => { e.preventDefault(); drop.classList.add('dragover'); }));
  ['dragleave','drop'].forEach(evt => drop.addEventListener(evt, e => { e.preventDefault(); drop.classList.remove('dragover'); }));
  drop.addEventListener('drop', e => addFiles(e.dataTransfer.files));
  document.getElementById('clearBtn').addEventListener('click', () => { files = []; updateFileList(); showStatus('Lista limpa. Envie novos PDFs para continuar.'); });
  document.getElementById('processBtn').addEventListener('click', processFiles);
}

function addFiles(fileList) {
  const incoming = Array.from(fileList).filter(f => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf'));
  files = tool.multiple ? [...files, ...incoming] : incoming.slice(0, 1);
  updateFileList();
  if (incoming.length) showStatus(`${incoming.length} arquivo(s) carregado(s).`);
}

function updateFileList() {
  const list = document.getElementById('fileList');
  if (!list) return;
  list.innerHTML = files.map((file, index) => `
    <div class="file-row">
      <div class="file-meta"><i class='bx bxs-file-pdf'></i><div><span>${file.name}</span><small>${formatBytes(file.size)}</small></div></div>
      <div class="file-actions">
        <button class="icon-btn" title="Subir" onclick="moveFile(${index}, -1)"><i class='bx bx-up-arrow-alt'></i></button>
        <button class="icon-btn" title="Descer" onclick="moveFile(${index}, 1)"><i class='bx bx-down-arrow-alt'></i></button>
        <button class="icon-btn" title="Remover" onclick="removeFile(${index})"><i class='bx bx-x'></i></button>
      </div>
    </div>`).join('');
}
window.moveFile = (index, dir) => {
  const target = index + dir;
  if (target < 0 || target >= files.length) return;
  [files[index], files[target]] = [files[target], files[index]];
  updateFileList();
};
window.removeFile = index => { files.splice(index, 1); updateFileList(); };

function getValue(id) { return document.getElementById(id)?.value || ''; }
function showStatus(html) { const box = document.getElementById('statusBox'); box.innerHTML = html; box.classList.add('show'); }
function ensureFiles(min = 1) { if (files.length < min) { showStatus(`Envie pelo menos ${min} arquivo(s) PDF para continuar.`); return false; } return true; }
function downloadBlob(bytes, name, type = 'application/pdf') {
  const blob = bytes instanceof Blob ? bytes : new Blob([bytes], {type});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function safeName(name, suffix) { return name.replace(/\.pdf$/i, '') + suffix; }

async function processFiles() {
  try {
    if (!ensureFiles(toolKey === 'merge' ? 2 : 1)) return;
    if (!window.PDFLib) { showStatus('A biblioteca PDF-lib não carregou. Verifique a conexão com a internet ou inclua a biblioteca localmente.'); return; }
    showStatus('Processando...');
    if (toolKey === 'merge') return mergePDFs();
    if (toolKey === 'split') return splitPDF();
    if (toolKey === 'rotate') return rotatePDFs();
    if (toolKey === 'watermark') return watermarkPDFs();
  } catch (error) {
    console.error(error);
    showStatus(`<b>Não foi possível processar.</b><br>${error.message || error}`);
  }
}

async function mergePDFs() {
  const { PDFDocument } = PDFLib;
  const merged = await PDFDocument.create();
  for (const file of files) {
    const src = await PDFDocument.load(await file.arrayBuffer());
    const pages = await merged.copyPages(src, src.getPageIndices());
    pages.forEach(p => merged.addPage(p));
  }
  const bytes = await merged.save();
  downloadBlob(bytes, 'pdf-orbit-juntado.pdf');
  showStatus(`<b>PDF juntado com sucesso.</b><br>Arquivos combinados: ${files.length}.`);
}

function parseRanges(text, total) {
  const parts = text.split(',').map(p => p.trim()).filter(Boolean);
  const pages = [];
  for (const part of parts) {
    if (part.includes('-')) {
      const [a,b] = part.split('-').map(n => parseInt(n.trim(), 10));
      if (!a || !b || a > b) continue;
      for (let i=a; i<=b; i++) if (i >= 1 && i <= total) pages.push(i - 1);
    } else {
      const n = parseInt(part, 10);
      if (n >= 1 && n <= total) pages.push(n - 1);
    }
  }
  return [...new Set(pages)];
}

async function splitPDF() {
  const { PDFDocument } = PDFLib;
  const src = await PDFDocument.load(await files[0].arrayBuffer());
  const mode = getValue('splitMode');
  const total = src.getPageCount();
  if (mode === 'single') {
    if (!window.JSZip) { showStatus('JSZip não carregou. Não foi possível gerar o pacote ZIP.'); return; }
    const zip = new JSZip();
    for (let i=0; i<total; i++) {
      const out = await PDFDocument.create();
      const [page] = await out.copyPages(src, [i]);
      out.addPage(page);
      zip.file(`pagina-${String(i+1).padStart(2,'0')}.pdf`, await out.save());
    }
    const blob = await zip.generateAsync({type:'blob'});
    downloadBlob(blob, safeName(files[0].name, '-paginas.zip'), 'application/zip');
    showStatus(`<b>PDF dividido com sucesso.</b><br>${total} páginas exportadas em ZIP.`);
    return;
  }
  const indices = parseRanges(getValue('ranges'), total);
  if (!indices.length) { showStatus(`Informe páginas válidas. O PDF possui ${total} página(s).`); return; }
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, indices);
  pages.forEach(p => out.addPage(p));
  downloadBlob(await out.save(), safeName(files[0].name, '-dividido.pdf'));
  showStatus(`<b>PDF dividido com sucesso.</b><br>Páginas exportadas: ${indices.map(i=>i+1).join(', ')}.`);
}

async function rotatePDFs() {
  const { PDFDocument, degrees } = PDFLib;
  const angle = Number(getValue('degrees') || 90);
  if (files.length === 1) {
    const doc = await PDFDocument.load(await files[0].arrayBuffer());
    doc.getPages().forEach(page => page.setRotation(degrees(angle)));
    downloadBlob(await doc.save(), safeName(files[0].name, `-rodado-${angle}.pdf`));
    showStatus(`<b>PDF rodado com sucesso.</b><br>Ângulo aplicado: ${angle}°.`);
    return;
  }
  if (!window.JSZip) { showStatus('JSZip não carregou. Não foi possível gerar o pacote ZIP.'); return; }
  const zip = new JSZip();
  for (const file of files) {
    const doc = await PDFDocument.load(await file.arrayBuffer());
    doc.getPages().forEach(page => page.setRotation(degrees(angle)));
    zip.file(safeName(file.name, `-rodado-${angle}.pdf`), await doc.save());
  }
  const blob = await zip.generateAsync({type:'blob'});
  downloadBlob(blob, `pdfs-rodados-${angle}.zip`, 'application/zip');
  showStatus(`<b>PDFs rodados com sucesso.</b><br>${files.length} arquivos exportados em ZIP.`);
}

function watermarkPosition(page, text, size, pos) {
  const { width, height } = page.getSize();
  const approxWidth = text.length * size * .55;
  const margin = 36;
  const map = {
    'center': [(width - approxWidth)/2, height/2],
    'top-left': [margin, height - margin - size],
    'top-right': [width - approxWidth - margin, height - margin - size],
    'bottom-left': [margin, margin],
    'bottom-right': [width - approxWidth - margin, margin]
  };
  return map[pos] || map.center;
}

async function watermarkPDFs() {
  const { PDFDocument, StandardFonts, rgb, degrees } = PDFLib;
  const text = getValue('watermarkText') || "CONFIDENCIAL";
  const opacity = Number(getValue('opacity') || .28);
  const fontSize = Number(getValue('fontSize') || 46);
  const pos = getValue('position') || 'center';
  async function mark(file) {
    const doc = await PDFDocument.load(await file.arrayBuffer());
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    doc.getPages().forEach(page => {
      const [x,y] = watermarkPosition(page, text, fontSize, pos);
      page.drawText(text, { x, y, size: fontSize, font, color: rgb(0.9,0.1,0.45), opacity, rotate: pos === 'center' ? degrees(-28) : degrees(0) });
    });
    return doc.save();
  }
  if (files.length === 1) {
    downloadBlob(await mark(files[0]), safeName(files[0].name, '-marca-dagua.pdf'));
    showStatus(`<b>Marca d'água aplicada.</b><br>Texto: ${text}`);
    return;
  }
  if (!window.JSZip) { showStatus('JSZip não carregou. Não foi possível gerar o pacote ZIP.'); return; }
  const zip = new JSZip();
  for (const file of files) zip.file(safeName(file.name, '-marca-dagua.pdf'), await mark(file));
  const blob = await zip.generateAsync({type:'blob'});
  downloadBlob(blob, 'pdfs-com-marca-dagua.zip', 'application/zip');
  showStatus(`<b>Marca d'água aplicada.</b><br>${files.length} arquivos exportados em ZIP.`);
}

render();
