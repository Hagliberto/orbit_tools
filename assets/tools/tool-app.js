const HOME_TOOL_ICONS = [
  ['bx-git-merge', '#38d39f'],
  ['bx-cut', '#4cc9f0'],
  ['bx-rotate-right', '#ff9f43'],
  ['bx-droplet', '#ff5ca8'],
  ['bx-image-alt', '#8b5cf6'],
  ['bx-expand-alt', '#22d3ee'],
  ['bx-collapse-alt', '#fbbf24'],
  ['bx-eraser', '#f87171']
];

const TOOL_CONFIG = {
  merge: {
    title: 'Juntar PDF',
    category: 'PDF',
    icon: 'bx-git-merge',
    color: '#38d39f',
    multiple: true,
    accepts: '.pdf',
    fileKind: 'pdf',
    action: 'Juntar PDFs',
    description: 'Mescle e junte PDFs na ordem que desejar. Envie vários arquivos, organize a lista, selecione páginas e gere um único documento final.',
    steps: ['Envie dois ou mais PDFs.', 'Organize a sequência usando as setas da lista.', 'Selecione as páginas desejadas e baixe o PDF final.'],
    options: [
      { type: 'toggle', key: 'mergeSelectionMode', label: 'Páginas para juntar', value: 'all', choices: [['all', 'Todas'], ['ranges', 'Selecionar páginas']] },
      { type: 'text', key: 'mergeRanges', label: 'Páginas ou intervalos', value: '1-3, 5', hint: 'Ex.: 1-3, 5, 8-10', full: true }
    ]
  },
  split: {
    title: 'Dividir PDF',
    category: 'PDF',
    icon: 'bx-cut',
    color: '#4cc9f0',
    multiple: false,
    accepts: '.pdf',
    fileKind: 'pdf',
    action: 'Dividir PDF',
    description: 'Separe páginas específicas, intervalos ou transforme cada página do documento em um PDF independente.',
    steps: ['Envie um único PDF.', 'Escolha o modo de divisão.', 'A prévia é atualizada conforme a seleção.'],
    options: [
      { type: 'toggle', key: 'splitMode', label: 'Modo de divisão', value: 'ranges', choices: [['ranges', 'Páginas / intervalos'], ['single', 'Cada página']] },
      { type: 'text', key: 'ranges', label: 'Páginas ou intervalos', value: '1-3, 5', hint: 'Ex.: 1-3, 5, 8-10', full: true }
    ]
  },
  rotate: {
    title: 'Girar PDF',
    category: 'PDF',
    icon: 'bx-rotate-right',
    color: '#ff9f43',
    multiple: true,
    accepts: '.pdf',
    fileKind: 'pdf',
    action: 'Girar PDF',
    description: 'Gire um ou vários arquivos PDF de forma local, com direção padrão por arquivo e ajuste individual por página na prévia.',
    steps: ['Envie um ou mais PDFs.', 'Escolha a direção padrão por arquivo.', 'Ajuste páginas individualmente na prévia e baixe o resultado.'],
    options: []
  },
  watermark: {
    title: "Marca d'água",
    category: 'PDF',
    icon: 'bx-droplet',
    color: '#ff5ca8',
    multiple: true,
    accepts: '.pdf',
    fileKind: 'pdf',
    action: "Aplicar marca d'água",
    description: 'Insira um texto sobre o PDF escolhendo posição, transparência e tamanho. A prévia do documento é atualizada automaticamente.',
    steps: ['Envie um ou mais PDFs.', 'Defina o texto e o posicionamento.', 'Acompanhe a prévia e baixe o resultado.'],
    options: [
      { type: 'text', key: 'watermarkText', label: "Texto da marca d'água", value: 'CONFIDENCIAL', full: true },
      { type: 'toggle', key: 'position', label: 'Posição', value: 'center', choices: [['center', 'Centro'], ['top-left', 'Topo E.'], ['top-right', 'Topo D.'], ['bottom-left', 'Inf. E.'], ['bottom-right', 'Inf. D.']] },
      { type: 'checkbox', key: 'enableWatermarkColor', label: 'Escolher cor da marca', value: false },
      { type: 'color-palette', key: 'watermarkColor', label: "Cor da marca d'água", value: '#f02484' },
      { type: 'range', key: 'opacity', label: 'Transparência', value: '0.28', min: '0.05', max: '0.8', step: '0.01' },
      { type: 'number', key: 'fontSize', label: 'Tamanho da fonte', value: '46' }
    ],
    notice: 'A marca d’água desta versão é em texto, ideal para identificações como “Confidencial”, “Rascunho” e similares.'
  },
  imageConvert: {
    title: 'Converter imagem',
    category: 'Imagem',
    icon: 'bx-image-alt',
    color: '#8b5cf6',
    multiple: true,
    accepts: '.png,.jpg,.jpeg,.webp',
    fileKind: 'image',
    action: 'Converter imagens',
    description: 'Converta imagens entre PNG, JPG/JPEG, WEBP e ICO diretamente no navegador, com prévia atualizada em tempo real.',
    steps: ['Envie uma ou mais imagens.', 'Escolha o formato de saída.', 'Veja a prévia atualizada e baixe os arquivos convertidos.'],
    options: [
      { type: 'toggle', key: 'outputFormat', label: 'Formato de saída', value: 'image/png', choices: [['image/png', 'PNG'], ['image/jpeg', 'JPG'], ['image/webp', 'WEBP'], ['image/x-icon', 'ICO']] },
      { type: 'toggle', key: 'icoSize', label: 'Tamanho do ícone', value: '256', choices: [['32', '32px'], ['64', '64px'], ['128', '128px'], ['256', '256px']] },
      { type: 'range', key: 'quality', label: 'Qualidade (JPG/WEBP)', value: '0.92', min: '0.1', max: '1', step: '0.01' }
    ],
    notice: 'Ao converter para JPG, áreas transparentes recebem fundo branco automaticamente. O formato ICO é gerado localmente.'
  },
  imageResize: {
    title: 'Redimensionar imagem',
    category: 'Imagem',
    icon: 'bx-expand-alt',
    color: '#22d3ee',
    multiple: true,
    accepts: '.png,.jpg,.jpeg,.webp',
    fileKind: 'image',
    action: 'Redimensionar imagens',
    description: 'Escolha dimensões padrão para ajustar suas imagens com mais rapidez, com prévia imediata do resultado.',
    steps: ['Envie uma ou mais imagens.', 'Escolha a dimensão desejada.', 'Visualize a prévia atualizada e baixe as versões redimensionadas.'],
    options: [
      { type: 'toggle', key: 'resizePreset', label: 'Dimensões disponíveis', value: '1024x1024', choices: [['512x512', '512×512'], ['800x600', '800×600'], ['1024x1024', '1024×1024'], ['1200x628', '1200×628'], ['1280x720', '1280×720'], ['1920x1080', '1920×1080'], ['1080x1920', '1080×1920']] },
      { type: 'toggle', key: 'resizeFormat', label: 'Formato de saída', value: 'auto', choices: [['auto', 'Original'], ['image/png', 'PNG'], ['image/jpeg', 'JPG'], ['image/webp', 'WEBP']] },
      { type: 'range', key: 'resizeQuality', label: 'Qualidade (JPG/WEBP)', value: '0.92', min: '0.1', max: '1', step: '0.01' }
    ],
    notice: 'As imagens são ajustadas para caber nas dimensões escolhidas sem distorção, centralizando o conteúdo.'
  },
  imageCompress: {
    title: 'Comprimir imagem',
    category: 'Imagem',
    icon: 'bx-collapse-alt',
    color: '#fbbf24',
    multiple: true,
    accepts: '.png,.jpg,.jpeg,.webp',
    fileKind: 'image',
    action: 'Comprimir imagens',
    description: 'Reduza o peso dos arquivos ajustando qualidade e formato, com prévia em tempo real.',
    steps: ['Envie as imagens.', 'Escolha o formato e o nível de qualidade.', 'Veja a prévia e baixe as versões otimizadas.'],
    options: [
      { type: 'toggle', key: 'compressFormat', label: 'Formato de saída', value: 'image/jpeg', choices: [['image/jpeg', 'JPG'], ['image/webp', 'WEBP'], ['image/png', 'PNG']] },
      { type: 'range', key: 'compressQuality', label: 'Qualidade', value: '0.78', min: '0.1', max: '1', step: '0.01' }
    ],
    notice: 'PNG nem sempre reduz tanto quanto JPG/WEBP. Para maior compressão, prefira JPG ou WEBP.'
  },
  imageBgRemove: {
    title: 'Remover fundo',
    category: 'Imagem',
    icon: 'bx-eraser',
    color: '#f87171',
    multiple: true,
    accepts: '.png,.jpg,.jpeg,.webp',
    fileKind: 'image',
    action: 'Remover fundo',
    description: 'Envie a imagem, aguarde o recorte automático e veja a prévia já sem fundo em um fluxo simples, direto e visual.',
    steps: ['Envie uma ou mais imagens.', 'O sistema tenta detectar o objeto principal e separar o fundo automaticamente.', 'Veja a prévia em tempo real e baixe o PNG transparente.'],
    options: [],
    notice: 'A remoção é automática e gera saída em PNG transparente. O melhor resultado ocorre quando o objeto está bem destacado em relação ao fundo.'
  }
};

const app = document.getElementById('pdfToolApp');
const toolKey = document.body.dataset.tool;
const tool = TOOL_CONFIG[toolKey];
let files = [];
let previews = new Map();
let dynamicPreviewUrl = null;
let dynamicPreviewUrls = [];
let currentPreviewPage = 1;
let previewItems = [];
const PREVIEW_PAGE_SIZE = 4;
let bgProcessed = new Map();
let previewTimer = null;
let previewRenderToken = 0;
let rotateAngles = new Map();
let splitSelectedPages = new Set();
let splitTotalPages = 0;
let splitManualSelection = false;
let lastPdfBlobForModal = null;
let pdfPageEdits = new Map();
let imageRotations = new Map();

if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

function pageEditKey(fileIndex, pageIndex) { return `${fileIndex}:${pageIndex}`; }
function getPageEdit(fileIndex, pageIndex) { return pdfPageEdits.get(pageEditKey(fileIndex, pageIndex)) || { hidden: false, rotation: 0 }; }
function setPageEdit(fileIndex, pageIndex, patch) {
  const key = pageEditKey(fileIndex, pageIndex);
  const current = getPageEdit(fileIndex, pageIndex);
  pdfPageEdits.set(key, { ...current, ...patch });
}
function effectiveRotateAngle(fileIndex, pageIndex = null) {
  const fileAngle = rotateAngles.get(fileIndex) ?? Number(getValue('degrees') || 0);
  const pageExtra = pageIndex == null ? 0 : (getPageEdit(fileIndex, pageIndex).rotation || 0);
  return ((fileAngle + pageExtra) % 360 + 360) % 360;
}

if (!tool) {
  app.innerHTML = '<div style="padding:40px;color:white">Ferramenta não encontrada.</div>';
} else {
  document.documentElement.style.setProperty('--tool-color', tool.color);
  document.title = `${tool.title} — Orbit Tools`;
  render();
}

function render() {
  app.innerHTML = `
    <nav class="topbar topbar-rich">
      <div class="topbar-main">
        <a class="menu-carousel-btn appbar-icon-only" href="../../index.html" aria-label="Voltar ao menu"><span class="carousel-icon"></span></a>
        <div class="topbar-copy">
          <div class="title-line">
            <span class="badge badge-inline"><i class='bx ${tool.icon}'></i> ${tool.category}</span>
            <h1 class="appbar-title">${tool.title}</h1>
          </div>
          <p class="appbar-description">${tool.description}</p>
        </div>
      </div>
      <div class="topbar-actions">
        <details class="help-bubble">
          <summary aria-label="Ajuda e fluxo"><i class='bx bx-help-circle'></i></summary>
          <div class="help-panel">
            <strong>Fluxo da ferramenta</strong>
            <ol>${tool.steps.map(step => `<li>${step}</li>`).join('')}</ol>
          </div>
        </details>
        <label class="appbar-upload" id="appbarDropzone" for="fileInput">
          <i class='bx ${tool.fileKind === 'pdf' ? 'bx-file' : 'bx-image'}'></i>
          <div><strong>${tool.multiple ? 'Adicionar arquivos' : 'Adicionar arquivo'}</strong><span>${tool.fileKind === 'pdf' ? 'PDF' : 'Imagem'}${tool.multiple ? 's' : ''}</span></div>
        </label>
      </div>
    </nav>

    <input id="fileInput" class="hidden-file-input" type="file" accept="${tool.accepts}" ${tool.multiple ? 'multiple' : ''}>

    <section class="empty-state card">
      <label class="center-upload-dropzone" id="centerDropzone" for="fileInput">
        <div class="empty-state-icon"><i class='bx ${tool.icon}'></i></div>
        <span class="upload-kicker">Orbit Tools • ${tool.category}</span>
        <h2>${tool.title}</h2>
        <p>Arraste ${tool.fileKind === 'pdf' ? 'seus PDFs' : 'suas imagens'} para cá ou clique para selecionar. Depois do upload, as opções, ações e prévias serão exibidas em uma área ampla e organizada.</p>
        <strong><i class='bx bx-upload'></i> ${tool.multiple ? 'Selecionar arquivos' : 'Selecionar arquivo'}</strong>
      </label>
    </section>

    <section class="workbench">
      <aside class="card control-panel">
        <div class="panel-section-heading"><h2>Arquivos e ações</h2><span>Organize, configure e processe.</span></div>
        <div class="file-list" id="fileList"></div>
        <div class="options-grid">${renderOptions()}</div>
        <div id="splitPageSelector" class="split-page-selector"></div>
        <div class="actions">
          <button class="primary-btn" id="processBtn"><i class='bx bx-play-circle'></i> ${tool.action}</button>
          <button class="ghost-btn" id="clearBtn"><i class='bx bx-trash'></i> Limpar tudo</button>
        </div>
        <div class="status" id="statusBox"></div>
      </aside>

      <section class="card preview-column">
        <div class="preview-column-head"><div><span class="preview-kicker">Prévia</span><h2>Visualização do resultado</h2><p>${tool.fileKind === 'pdf' ? 'Clique em uma página do PDF para abrir em modal. Use os botões de cada item para baixar, girar, refazer, exibir/ocultar ou limpar.' : 'Acompanhe a prévia do resultado em tempo real. Use os botões de cada item para baixar, girar, refazer ou limpar.'}</p></div></div>
        <details class="preview-expander">
          <summary><div class="preview-summary-left"><span class="preview-title">Prévia visual</span><span class="preview-hint">${tool.fileKind === 'pdf' ? 'Renderização em tempo real na interface.' : 'Prévia atualizada em tempo real na interface.'}</span></div><span class="preview-summary-indicator"><i class='bx bx-chevron-down'></i></span></summary>
          <div class="preview-panel"><div class="preview-box" id="previewBox"><span style="color: rgba(226,232,240,.65)">A prévia aparecerá aqui assim que houver arquivos carregados.</span></div></div>
        </details>
      </section>
    </section>

    <div class="pdf-page-modal" id="pdfPageModal" aria-hidden="true"><div class="pdf-page-modal-card"><button class="modal-close" onclick="closePdfPageModal()"><i class='bx bx-x'></i></button><div id="pdfModalContent"></div></div></div>
    <footer class="footer"><a href="../desenvolvedor/index.html">Hagliberto Alves de Oliveira</a> • Orbit Tools</footer>
  `;
  bindEvents();
  updateFileList();
  initMenuCarouselButtons();
  syncToolStage();
  requestPreviewUpdate(true);
}

function renderOptions() {
  if (!tool.options?.length) {
    return '<div class="option full hidden" data-option="staticOrder"><label>Configuração</label><input value="Usar ordem atual dos arquivos" disabled></div>';
  }
  return tool.options.map(opt => {
    const full = opt.full ? ' full' : '';
    if (opt.type === 'toggle') {
      return `
        <div class="option${full}" data-option="${opt.key}">
          <label>${opt.label}</label>
          <input class="toggle-input" id="${opt.key}" type="hidden" value="${opt.value}">
          <div class="toggle-group" data-key="${opt.key}">
            ${opt.choices.map(([v, l]) => `<button type="button" class="toggle-btn ${String(v) === String(opt.value) ? 'active' : ''}" data-value="${v}">${l}</button>`).join('')}
          </div>
        </div>`;
    }
    if (opt.type === 'range') {
      return `
        <div class="option${full}" data-option="${opt.key}">
          <div class="range-head">
            <label for="${opt.key}">${opt.label}</label>
            <span class="range-value" id="${opt.key}Value">${opt.value}</span>
          </div>
          <input id="${opt.key}" type="range" value="${opt.value}" min="${opt.min}" max="${opt.max}" step="${opt.step}">
        </div>`;
    }
    if (opt.type === 'checkbox') {
      return `
        <div class="option${full}" data-option="${opt.key}">
          <label>${opt.label}</label>
          <div class="switch-row">
            <span>${opt.value ? 'Ativado' : 'Desativado'}</span>
            <label class="switch">
              <input id="${opt.key}" type="checkbox" ${opt.value ? 'checked' : ''}>
              <span class="switch-slider"></span>
            </label>
          </div>
        </div>`;
    }
    if (opt.type === 'color-palette') {
      const colors = ['#f02484','#ffffff','#000000','#38d39f','#4cc9f0','#ff9f43','#ff5ca8','#8b5cf6','#fbbf24','#ef4444','#22d3ee','#10b981'];
      return `<div class="option${full}" data-option="${opt.key}"><label>${opt.label}</label><input id="${opt.key}" type="color" value="${opt.value}"><div class="color-swatches">${colors.map(c => `<button type="button" class="color-chip" style="background:${c}" data-color="${c}" data-target="${opt.key}"></button>`).join('')}</div></div>`;
    }
    return `<div class="option${full}" data-option="${opt.key}"><label for="${opt.key}">${opt.label}</label><input id="${opt.key}" type="${opt.type}" value="${opt.value ?? ''}" ${opt.hint ? `placeholder="${opt.hint}"` : ''}></div>`;
  }).join('');
}

function initMenuCarouselButtons() {
  document.querySelectorAll('.menu-carousel-btn').forEach(btn => {
    const iconWrap = btn.querySelector('.carousel-icon');
    if (!iconWrap || btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';
    let idx = 0;
    const paint = () => {
      const [icon, color] = HOME_TOOL_ICONS[idx];
      iconWrap.innerHTML = `<i class='bx ${icon}'></i>`;
      iconWrap.style.color = color;
      iconWrap.style.boxShadow = `0 0 18px ${color}44, inset 0 0 0 1px rgba(255,255,255,.06)`;
      iconWrap.style.transform = 'scale(1.08)';
      setTimeout(() => { iconWrap.style.transform = 'scale(1)'; }, 160);
      idx = (idx + 1) % HOME_TOOL_ICONS.length;
    };
    paint();
    setInterval(paint, 1250);
  });
}

function bindEvents() {
  const input = document.getElementById('fileInput');
  const drops = [document.getElementById('centerDropzone'), document.getElementById('appbarDropzone')].filter(Boolean);
  input.addEventListener('change', e => addFiles(e.target.files));
  drops.forEach(drop => {
    ['dragenter', 'dragover'].forEach(evt => drop.addEventListener(evt, e => {
      e.preventDefault();
      drop.classList.add('dragover');
    }));
    ['dragleave', 'drop'].forEach(evt => drop.addEventListener(evt, e => {
      e.preventDefault();
      drop.classList.remove('dragover');
    }));
    drop.addEventListener('drop', e => addFiles(e.dataTransfer.files));
  });
  document.addEventListener('click', e => {
    document.querySelectorAll('.help-bubble[open]').forEach(d => { if (!d.contains(e.target)) d.removeAttribute('open'); });
    if (e.target?.id === 'pdfPageModal') closePdfPageModal();
  });
  document.getElementById('clearBtn').addEventListener('click', clearFiles);
  document.getElementById('processBtn').addEventListener('click', processFiles);

  document.querySelectorAll('.toggle-group').forEach(group => {
    group.addEventListener('click', e => {
      const btn = e.target.closest('.toggle-btn');
      if (!btn) return;
      const key = group.dataset.key;
      group.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const input = document.getElementById(key);
      if (input) input.value = btn.dataset.value;
      if (key === 'degrees') { files.forEach((_, idx) => rotateAngles.set(idx, Number(btn.dataset.value))); updateFileList(); }
      updateOptionVisibility();
      requestPreviewUpdate();
    });
  });

  document.querySelectorAll('input[type="range"]').forEach(range => {
    const out = document.getElementById(`${range.id}Value`);
    const sync = () => { if (out) out.textContent = range.value; };
    sync();
    range.addEventListener('input', () => {
      sync();
      requestPreviewUpdate();
    });
  });

  document.querySelectorAll('.switch input[type="checkbox"]').forEach(chk => {
    chk.addEventListener('change', e => {
      const statusText = e.target.closest('.switch-row')?.querySelector('span');
      if (statusText) statusText.textContent = chk.checked ? 'Ativado' : 'Desativado';
      updateOptionVisibility();
      requestPreviewUpdate();
    });
  });

  document.querySelectorAll('input[type="number"], input[type="text"], input[type="color"]').forEach(inp => {
    inp.addEventListener('input', () => requestPreviewUpdate());
  });
  document.querySelectorAll('.color-chip').forEach(btn => btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.target);
    if (target) target.value = btn.dataset.color;
    requestPreviewUpdate();
  }));

  updateOptionVisibility();
}

function updateOptionVisibility() {
  const setVisible = (key, visible) => {
    const el = document.querySelector(`[data-option="${key}"]`);
    if (el) el.classList.toggle('hidden', !visible);
  };
  if (toolKey === 'split') setVisible('ranges', getValue('splitMode') === 'ranges');
  if (toolKey === 'merge') setVisible('mergeRanges', getValue('mergeSelectionMode') === 'ranges');
  if (toolKey === 'imageConvert') {
    const format = getValue('outputFormat');
    setVisible('icoSize', format === 'image/x-icon');
    setVisible('quality', ['image/jpeg', 'image/webp'].includes(format));
  }
  if (toolKey === 'watermark') {
    setVisible('watermarkColor', !!getValue('enableWatermarkColor'));
  }
}

function syncToolStage() {
  if (!app) return;
  const hasFiles = files.length > 0;
  app.classList.toggle('initial-state', !hasFiles);
  app.classList.toggle('has-files', hasFiles);
}

function clearFiles() {
  files = [];
  rotateAngles = new Map();
  splitSelectedPages = new Set();
  splitTotalPages = 0;
  splitManualSelection = false;
  currentPreviewPage = 1;
  bgProcessed = new Map();
  pdfPageEdits = new Map();
  imageRotations = new Map();
  previews.forEach(url => URL.revokeObjectURL(url));
  previews = new Map();
  clearDynamicPreview();
  updateFileList();
  syncToolStage();
  updateSplitPageSelector();
  requestPreviewUpdate(true);
  showStatus('Lista limpa. Envie novos arquivos para continuar.');
}

function isAccepted(file) {
  const name = file.name.toLowerCase();
  if (tool.fileKind === 'pdf') return file.type === 'application/pdf' || name.endsWith('.pdf');
  return ['.png', '.jpg', '.jpeg', '.webp'].some(ext => name.endsWith(ext));
}

function addFiles(fileList) {
  const incoming = Array.from(fileList || []).filter(isAccepted);
  if (!incoming.length) {
    showStatus('Nenhum arquivo compatível foi encontrado na seleção.');
    return;
  }
  if (!tool.multiple) { files = incoming.slice(0, 1); bgProcessed = new Map(); rotateAngles = new Map(); imageRotations = new Map(); }
  else files = [...files, ...incoming];
  files.forEach((_, i) => { if (!rotateAngles.has(i)) rotateAngles.set(i, Number(getValue('degrees') || 0)); if (!imageRotations.has(i)) imageRotations.set(i, 0); });
  currentPreviewPage = 1;
  incoming.forEach(file => {
    const key = file.name + file.size;
    if (!previews.has(key) && tool.fileKind === 'image') previews.set(key, URL.createObjectURL(file));
  });
  updateFileList();
  syncToolStage();
  updateSplitPageSelector();
  requestPreviewUpdate(true);
  showStatus(`${incoming.length} arquivo(s) carregado(s).`);
}

function updateFileList() {
  const list = document.getElementById('fileList');
  if (!list) return;
  if (!files.length) {
    list.innerHTML = '';
    syncToolStage();
    return;
  }
  list.innerHTML = files.map((file, index) => {
    const preview = tool.fileKind === 'image' ? previews.get(file.name + file.size) : null;
    return `
      <div class="file-row">
        <div class="file-meta">
          ${preview ? `<img class="file-thumb" src="${preview}" alt="Prévia">` : `<i class='bx ${tool.fileKind === 'pdf' ? 'bxs-file-pdf' : 'bxs-image'}'></i>`}
          <div><span>${escapeHtml(file.name)}</span><small>${formatBytes(file.size)}</small></div>
        </div>
        <div class="file-actions">
          ${toolKey === 'rotate' ? `<div class="mini-toggle-row"><button class="mini-toggle ${rotateAngles.get(index)===0?'active':''}" onclick="setRotateAngle(${index},0)">0°</button><button class="mini-toggle ${rotateAngles.get(index)===90?'active':''}" onclick="setRotateAngle(${index},90)">Direita</button><button class="mini-toggle ${rotateAngles.get(index)===180?'active':''}" onclick="setRotateAngle(${index},180)">180°</button><button class="mini-toggle ${rotateAngles.get(index)===270?'active':''}" onclick="setRotateAngle(${index},270)">Esquerda</button></div>` : ''}
          ${tool.fileKind === 'image' ? `<div class="mini-toggle-row"><button class="mini-toggle action" onclick="applySingleFile(${index})">Aplicar</button><button class="mini-toggle" onclick="undoSingleFile(${index})">Desfazer</button></div>` : ''}
          <button class="icon-btn" title="Subir" onclick="moveFile(${index}, -1)"><i class='bx bx-up-arrow-alt'></i></button>
          <button class="icon-btn" title="Descer" onclick="moveFile(${index}, 1)"><i class='bx bx-down-arrow-alt'></i></button>
          <button class="icon-btn" title="Remover" onclick="removeFile(${index})"><i class='bx bx-x'></i></button>
        </div>
      </div>`;
  }).join('');
}

function clearDynamicPreview() {
  if (dynamicPreviewUrl) {
    URL.revokeObjectURL(dynamicPreviewUrl);
    dynamicPreviewUrl = null;
  }
  if (dynamicPreviewUrls.length) {
    dynamicPreviewUrls.forEach(url => URL.revokeObjectURL(url));
    dynamicPreviewUrls = [];
  }
}

function updatePreviewPlaceholder(message = 'A prévia do primeiro arquivo aparecerá aqui.') {
  const box = document.getElementById('previewBox');
  if (!box) return;
  clearDynamicPreview();
  box.innerHTML = `<span style="color: rgba(226,232,240,.65)">${message}</span>`;
}


function getPreviewActions(index, kind='generic') {
  const download = `<button type="button" class="preview-action-btn download" onclick="downloadPreviewAt(${index})"><i class='bx bx-download'></i> Baixar</button>`;
  const redo = `<button type="button" class="preview-action-btn" onclick="refazerPreviewAt(${index})"><i class='bx bx-refresh'></i> Refazer</button>`;
  const clear = `<button type="button" class="preview-action-btn danger" onclick="limparPreviewAt(${index})"><i class='bx bx-trash'></i> Limpar</button>`;
  return `${download}${redo}${clear}`;
}

function makePreviewCard(label, contentNode, meta = '', actionsHtml = '', modalPage = null, extraClass = '') {
  const card = document.createElement('article');
  card.className = `preview-card ${extraClass}`.trim();
  const header = document.createElement('div');
  header.className = 'preview-card-head';
  header.innerHTML = `
    <div class="preview-card-title"><strong>${escapeHtml(label)}</strong>${meta ? `<small>${escapeHtml(meta)}</small>` : ''}</div>
    ${actionsHtml ? `<div class="preview-card-actions">${actionsHtml}</div>` : ''}
  `;
  const body = document.createElement('div');
  body.className = 'preview-card-body';
  if (modalPage) {
    body.classList.add('clickable-preview');
    body.addEventListener('click', (ev) => { if (ev.target.closest('button')) return; openPdfPageModal(modalPage); });
  }
  body.appendChild(contentNode);
  card.appendChild(header);
  card.appendChild(body);
  return card;
}

function setPreviewGrid(cards, extraMessage = '', resetPage = false) {
  clearDynamicPreview();
  previewItems = cards || [];
  if (resetPage) currentPreviewPage = 1;
  const totalPages = Math.max(1, Math.ceil(previewItems.length / PREVIEW_PAGE_SIZE));
  if (currentPreviewPage > totalPages) currentPreviewPage = totalPages;
  renderCurrentPreviewPage(extraMessage);
}

function renderCurrentPreviewPage(extraMessage = '') {
  const box = document.getElementById('previewBox');
  if (!box) return;
  box.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'preview-grid';
  const start = (currentPreviewPage - 1) * PREVIEW_PAGE_SIZE;
  const visible = previewItems.slice(start, start + PREVIEW_PAGE_SIZE);
  visible.forEach(card => grid.appendChild(card));
  box.appendChild(grid);

  const totalPages = Math.max(1, Math.ceil(previewItems.length / PREVIEW_PAGE_SIZE));
  if (previewItems.length > PREVIEW_PAGE_SIZE) {
    const pager = document.createElement('div');
    pager.className = 'preview-pagination';
    pager.innerHTML = `
      <button type="button" ${currentPreviewPage <= 1 ? 'disabled' : ''} onclick="changePreviewPage(${currentPreviewPage - 1})"><i class='bx bx-chevron-left'></i></button>
      <span>Página ${currentPreviewPage} de ${totalPages} • ${previewItems.length} itens</span>
      <button type="button" ${currentPreviewPage >= totalPages ? 'disabled' : ''} onclick="changePreviewPage(${currentPreviewPage + 1})"><i class='bx bx-chevron-right'></i></button>
    `;
    box.appendChild(pager);
  }

  if (extraMessage) {
    const msg = document.createElement('p');
    msg.className = 'preview-extra-message';
    msg.textContent = extraMessage;
    box.appendChild(msg);
  }
}

window.changePreviewPage = (page) => {
  const totalPages = Math.max(1, Math.ceil(previewItems.length / PREVIEW_PAGE_SIZE));
  currentPreviewPage = Math.min(Math.max(1, page), totalPages);
  renderCurrentPreviewPage();
};

function setPreviewSource(source, label = 'Prévia') {
  if (!source) {
    updatePreviewPlaceholder();
    return;
  }
  let node;
  if (source instanceof Blob) {
    const url = URL.createObjectURL(source);
    dynamicPreviewUrls.push(url);
    node = document.createElement('img');
    node.src = url;
    node.alt = label;
  } else if (source && source.tagName === 'CANVAS') {
    node = source;
  } else if (typeof source === 'string') {
    node = document.createElement('img');
    node.src = source;
    node.alt = label;
  }
  if (node) setPreviewGrid([makePreviewCard(label, node)]);
}


async function renderPdfToolPreview() {
  const cards = [];
  for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
    const file = files[fileIndex];
    const data = new Uint8Array(await file.arrayBuffer());
    const pdf = await pdfjsLib.getDocument({ data }).promise;
    const totalPages = pdf.numPages;
    for (let pageNo = 1; pageNo <= totalPages; pageNo++) {
      const pageIndex = pageNo - 1;
      const edit = getPageEdit(fileIndex, pageIndex);
      const include = shouldIncludePdfPage(fileIndex, pageIndex, totalPages);
      const page = await pdf.getPage(pageNo);
      const baseViewport = page.getViewport({ scale: 1, rotation: effectiveRotateAngle(fileIndex, pageIndex) });
      const scale = Math.min(1.35, Math.max(0.8, 420 / baseViewport.width));
      const viewport = page.getViewport({ scale, rotation: effectiveRotateAngle(fileIndex, pageIndex) });
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      await page.render({ canvasContext: ctx, viewport }).promise;
      if (toolKey === 'watermark') drawWatermarkOnCanvas(canvas);
      const actions = getPdfPageActions(fileIndex, pageIndex, include, totalPages);
      const stateMeta = `${pageNo}/${totalPages}${!include ? ' • oculta/fora da seleção' : ''}${effectiveRotateAngle(fileIndex, pageIndex) ? ` • ${effectiveRotateAngle(fileIndex, pageIndex)}°` : ''}`;
      cards.push(makePreviewCard(`${file.name} • Página ${pageNo}`, canvas, stateMeta, actions, { fileIndex, pageNo, title: file.name }, !include ? 'is-hidden' : ''));
    }
  }
  setPreviewGrid(cards, '', true);
}

function shouldIncludePdfPage(fileIndex, pageIndex, totalPages) {
  const edit = getPageEdit(fileIndex, pageIndex);
  if (toolKey === 'split') {
    const mode = getValue('splitMode');
    let selected = [];
    if (splitManualSelection) selected = Array.from(splitSelectedPages);
    else if (mode === 'single') selected = Array.from({ length: totalPages }, (_, i) => i);
    else selected = parseRanges(getValue('ranges'), totalPages);
    if (!selected.length) selected = [0];
    return selected.includes(pageIndex) && !edit.hidden;
  }
  if (toolKey === 'merge') {
    const mode = getValue('mergeSelectionMode') || 'all';
    let selected = mode === 'ranges' ? parseRanges(getValue('mergeRanges'), totalPages) : Array.from({ length: totalPages }, (_, i) => i);
    if (!selected.length) selected = Array.from({ length: totalPages }, (_, i) => i);
    return selected.includes(pageIndex) && !edit.hidden;
  }
  return !edit.hidden;
}

function getPdfPageActions(fileIndex, pageIndex, include, totalPages) {
  const download = `<button type="button" class="preview-action-btn download" onclick="downloadPdfPage(${fileIndex},${pageIndex})"><i class='bx bx-download'></i> Baixar</button>`;
  const rotate = `<button type="button" class="preview-action-btn" onclick="rotatePdfPage(${fileIndex},${pageIndex},90)"><i class='bx bx-rotate-right'></i> Girar</button>`;
  const visibility = `<button type="button" class="preview-action-btn ${include ? '' : 'warning'}" onclick="togglePdfPageVisibility(${fileIndex},${pageIndex})"><i class='bx ${include ? 'bx-hide' : 'bx-show'}'></i> ${include ? 'Ocultar' : 'Exibir'}</button>`;
  const clear = `<button type="button" class="preview-action-btn danger" onclick="clearPdfPageEdits(${fileIndex},${pageIndex})"><i class='bx bx-trash'></i> Limpar</button>`;
  return `${download}${rotate}${visibility}${clear}`;
}

function drawWatermarkOnCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const text = getValue('watermarkText') || 'CONFIDENCIAL';
  const opacity = Number(getValue('opacity') || 0.28);
  const fontSize = Number(getValue('fontSize') || 46);
  const useCustom = !!getValue('enableWatermarkColor');
  const color = useCustom ? (getValue('watermarkColor') || '#f02484') : '#f02484';
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  ctx.font = `700 ${fontSize}px Segoe UI`;
  ctx.translate(canvas.width / 2, canvas.height / 2);
  if ((getValue('position') || 'center') === 'center') ctx.rotate(-28 * Math.PI / 180);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

window.rotatePdfPage = (fileIndex, pageIndex, delta = 90) => {
  const current = getPageEdit(fileIndex, pageIndex).rotation || 0;
  setPageEdit(fileIndex, pageIndex, { rotation: (current + delta) % 360 });
  requestPreviewUpdate(true);
};
window.togglePdfPageVisibility = (fileIndex, pageIndex) => {
  const current = getPageEdit(fileIndex, pageIndex).hidden || false;
  setPageEdit(fileIndex, pageIndex, { hidden: !current });
  requestPreviewUpdate(true);
};
window.clearPdfPageEdits = (fileIndex, pageIndex) => {
  pdfPageEdits.delete(pageEditKey(fileIndex, pageIndex));
  requestPreviewUpdate(true);
};
window.downloadPdfSource = (fileIndex) => { const file = files[fileIndex]; if (file) downloadBlob(file, file.name, 'application/pdf'); };

async function renderPdfBlob(blob, title = 'PDF') {
  const box = document.getElementById('previewBox');
  if (!box) return;
  const currentToken = ++previewRenderToken;
  try {
    if (!window.pdfjsLib) {
      clearDynamicPreview();
      const url = URL.createObjectURL(blob);
      dynamicPreviewUrls.push(url);
      box.innerHTML = `<iframe style="width:100%;height:760px;border:0;border-radius:16px" src="${url}#toolbar=0&navpanes=0" title="${title}"></iframe>`;
      return;
    }
    const data = new Uint8Array(await blob.arrayBuffer());
    const pdf = await pdfjsLib.getDocument({ data }).promise;
    const totalPages = pdf.numPages;
    const limit = Math.min(totalPages, 80);
    const cards = [];
    const maxCardWidth = 520;
    for (let pageNo = 1; pageNo <= limit; pageNo++) {
      const page = await pdf.getPage(pageNo);
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = Math.min(1.65, Math.max(0.9, maxCardWidth / baseViewport.width));
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      await page.render({ canvasContext: ctx, viewport }).promise;
      cards.push(makePreviewCard(`${title} • Página ${pageNo}`, canvas, `${pageNo}/${totalPages}`, getPreviewActions(pageNo-1), { blob, pageNo, title }));
      if (currentToken !== previewRenderToken) return;
    }
    const extra = totalPages > limit ? `Prévia limitada às ${limit} primeiras páginas de ${totalPages}.` : '';
    setPreviewGrid(cards, extra, true);
  } catch (error) {
    console.error(error);
    updatePreviewPlaceholder('Não foi possível renderizar a prévia deste PDF.');
  }
}

async function requestPreviewUpdate(immediate = false) {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(async () => {
    if (!files.length) {
      updatePreviewPlaceholder();
      return;
    }
    try {
      if (tool.fileKind === 'pdf') {
        await renderPdfToolPreview();
        return;
      }
      if (toolKey === 'imageBgRemove') {
        await renderBackgroundPreview(true);
        return;
      }
      if (toolKey === 'imageConvert') {
        await renderImageConvertPreview();
        return;
      }
      if (toolKey === 'imageResize') {
        await renderImageResizePreview();
        return;
      }
      if (toolKey === 'imageCompress') {
        await renderImageCompressPreview();
        return;
      }
      const cards = files.map((file, index) => {
        const src = previews.get(file.name + file.size);
        const img = document.createElement('img');
        img.src = src;
        img.alt = file.name;
        if (imageRotations.get(index)) img.style.transform = `rotate(${imageRotations.get(index)}deg)`;
        return makePreviewCard(file.name, img, `${formatBytes(file.size)}${imageRotations.get(index) ? ` • ${imageRotations.get(index)}°` : ''}`, getImagePreviewActions(index));
      });
      setPreviewGrid(cards);
    } catch (error) {
      console.error(error);
      updatePreviewPlaceholder('Não foi possível atualizar a prévia.');
    }
  }, immediate ? 60 : 180);
}

window.moveFile = (index, dir) => {
  const target = index + dir;
  if (target < 0 || target >= files.length) return;
  [files[index], files[target]] = [files[target], files[index]];
  updateFileList();
  syncToolStage();
  updateSplitPageSelector();
  requestPreviewUpdate(true);
};

window.removeFile = (index) => {
  const [removed] = files.splice(index, 1);
  if (removed) {
    const key = removed.name + removed.size;
    const url = previews.get(key);
    if (url) URL.revokeObjectURL(url);
    previews.delete(key);
    bgProcessed = new Map();
  pdfPageEdits = new Map();
  }
  updateFileList();
  syncToolStage();
  updateSplitPageSelector();
  requestPreviewUpdate(true);
};

function getValue(id) {
  const el = document.getElementById(id);
  if (!el) return '';
  return el.type === 'checkbox' ? el.checked : el.value;
}

function showStatus(html) {
  const box = document.getElementById('statusBox');
  if (!box) return;
  box.innerHTML = html;
  box.classList.add('show');
}

function ensureFiles(min = 1) {
  if (files.length < min) {
    showStatus(`Envie pelo menos ${min} arquivo(s) para continuar.`);
    return false;
  }
  return true;
}

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, idx)).toFixed(idx ? 2 : 0)} ${units[idx]}`;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c]));
}

function safeBaseName(name) { return name.replace(/\.[^.]+$/, ''); }
function extFromMime(type) { return ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/x-icon': 'ico' }[type] || 'bin'); }

function downloadBlob(bytes, name, type = 'application/octet-stream') {
  const blob = bytes instanceof Blob ? bytes : new Blob([bytes], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1600);
}

async function blobFromCanvas(canvas, type, quality) {
  return new Promise(resolve => canvas.toBlob(resolve, type, quality));
}

async function loadImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function drawImageContain(ctx, img, width, height) {
  const ratio = Math.min(width / img.naturalWidth, height / img.naturalHeight);
  const drawW = Math.round(img.naturalWidth * ratio);
  const drawH = Math.round(img.naturalHeight * ratio);
  const x = Math.round((width - drawW) / 2);
  const y = Math.round((height - drawH) / 2);
  ctx.drawImage(img, x, y, drawW, drawH);
}

function drawToCanvas(img, width, height, fill = null, contain = false) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, width, height);
  }
  if (contain) drawImageContain(ctx, img, width, height);
  else ctx.drawImage(img, 0, 0, width, height);
  return canvas;
}

async function packageResults(items, zipName) {
  if (items.length === 1) {
    downloadBlob(items[0].blob, items[0].name, items[0].type);
    return;
  }
  if (!window.JSZip) {
    showStatus('A biblioteca JSZip não carregou. Não foi possível gerar o ZIP.');
    return;
  }
  const zip = new JSZip();
  for (const item of items) zip.file(item.name, item.blob);
  const blob = await zip.generateAsync({ type: 'blob' });
  downloadBlob(blob, zipName, 'application/zip');
}

function sampleBorderPixels(data, width, height, step = 4) {
  const samples = [];
  const pushPixel = (x, y) => {
    const idx = (y * width + x) * 4;
    samples.push([data[idx], data[idx + 1], data[idx + 2]]);
  };
  for (let x = 0; x < width; x += step) { pushPixel(x, 0); pushPixel(x, height - 1); }
  for (let y = 0; y < height; y += step) { pushPixel(0, y); pushPixel(width - 1, y); }
  return samples;
}

function estimateBackgroundStats(data, width, height) {
  const samples = sampleBorderPixels(data, width, height, Math.max(2, Math.floor(Math.min(width, height) / 120)));
  const avg = [0, 0, 0];
  for (const s of samples) {
    avg[0] += s[0]; avg[1] += s[1]; avg[2] += s[2];
  }
  avg[0] /= samples.length; avg[1] /= samples.length; avg[2] /= samples.length;
  let variance = 0;
  for (const s of samples) {
    const dr = s[0] - avg[0], dg = s[1] - avg[1], db = s[2] - avg[2];
    variance += (dr * dr + dg * dg + db * db) / 3;
  }
  variance /= samples.length;
  const std = Math.sqrt(variance);
  const threshold = Math.max(26, Math.min(78, std * 2.4 + 18));
  return { avg, threshold };
}

function colorDistance(arr, idx, avg) {
  const dr = arr[idx] - avg[0];
  const dg = arr[idx + 1] - avg[1];
  const db = arr[idx + 2] - avg[2];
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

function removeBackgroundSmart(canvas) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const { width, height } = canvas;
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const { avg, threshold: baseThreshold } = estimateBackgroundStats(data, width, height);
  const total = width * height;

  // Conservative threshold: avoids deleting internal parts of the subject.
  const threshold = Math.max(18, Math.min(52, baseThreshold * 0.92));
  const edgeSoft = Math.max(10, threshold * 0.45);
  const mask = new Uint8Array(total);
  const qx = new Int32Array(total);
  const qy = new Int32Array(total);
  let head = 0, tail = 0;

  const enqueue = (x, y) => {
    const pos = y * width + x;
    if (mask[pos]) return;
    const idx = pos * 4;
    if (data[idx + 3] === 0 || colorDistance(data, idx, avg) <= threshold) {
      mask[pos] = 1;
      qx[tail] = x;
      qy[tail] = y;
      tail++;
    }
  };

  for (let x = 0; x < width; x++) { enqueue(x, 0); enqueue(x, height - 1); }
  for (let y = 0; y < height; y++) { enqueue(0, y); enqueue(width - 1, y); }

  while (head < tail) {
    const x = qx[head];
    const y = qy[head];
    head++;
    if (x > 0) enqueue(x - 1, y);
    if (x < width - 1) enqueue(x + 1, y);
    if (y > 0) enqueue(x, y - 1);
    if (y < height - 1) enqueue(x, y + 1);
  }

  // Remove only background connected to the image borders.
  for (let i = 0; i < total; i++) {
    if (mask[i]) data[i * 4 + 3] = 0;
  }

  // Slight edge softening only on pixels adjacent to removed background.
  const alpha = new Uint8ClampedArray(total);
  for (let i = 0; i < total; i++) alpha[i] = data[i * 4 + 3];
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const pos = y * width + x;
      if (alpha[pos] === 0) continue;
      const idx = pos * 4;
      const nearRemoved =
        alpha[pos - 1] === 0 || alpha[pos + 1] === 0 ||
        alpha[pos - width] === 0 || alpha[pos + width] === 0;
      if (nearRemoved) {
        const dist = colorDistance(data, idx, avg);
        if (dist <= threshold + edgeSoft) {
          const ratio = Math.max(0, Math.min(1, (dist - threshold) / edgeSoft));
          data[idx + 3] = Math.max(80, Math.round(255 * ratio));
        }
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

async function renderBackgroundPreview(resetPage = false) {
  const cards = [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const processed = bgProcessed.get(i);
    let node;
    let label;
    let meta;
    let actions;
    if (processed) {
      const img = document.createElement('img');
      img.src = processed.url;
      img.alt = `${file.name} sem fundo`;
      if (imageRotations.get(i)) img.style.transform = `rotate(${imageRotations.get(i)}deg)`;
      node = img;
      label = `${file.name} • sem fundo`;
      meta = 'PNG transparente';
      actions = `<button type="button" class="preview-action-btn download" onclick="downloadBackgroundAt(${i})"><i class='bx bx-download'></i> Baixar</button><button type="button" class="preview-action-btn" onclick="rotateImageAt(${i})"><i class='bx bx-rotate-right'></i> Girar</button><button type="button" class="preview-action-btn" onclick="processBackgroundAt(${i})"><i class='bx bx-refresh'></i> Refazer</button><button type="button" class="preview-action-btn danger" onclick="clearBackgroundAt(${i})"><i class='bx bx-trash'></i> Limpar</button>`;
    } else {
      const src = previews.get(file.name + file.size);
      const img = document.createElement('img');
      img.src = src;
      img.alt = file.name;
      if (imageRotations.get(i)) img.style.transform = `rotate(${imageRotations.get(i)}deg)`;
      node = img;
      label = file.name;
      meta = 'Imagem original';
      actions = `<button type="button" class="preview-action-btn download" onclick="downloadOriginalImageAt(${i})"><i class='bx bx-download'></i> Baixar</button><button type="button" class="preview-action-btn" onclick="rotateImageAt(${i})"><i class='bx bx-rotate-right'></i> Girar</button><button type="button" class="preview-action-btn" onclick="processBackgroundAt(${i})"><i class='bx bx-eraser'></i> Refazer</button><button type="button" class="preview-action-btn danger" onclick="removeFile(${i})"><i class='bx bx-trash'></i> Limpar</button>`;
    }
    cards.push(makePreviewCard(label, node, meta, actions));
  }
  setPreviewGrid(cards, '', resetPage);
}

window.processBackgroundAt = async (index) => {
  try {
    const file = files[index];
    if (!file) return;
    showStatus(`Removendo fundo de <b>${escapeHtml(file.name)}</b>...`);
    const img = await loadImage(file);
    const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, null);
    removeBackgroundSmart(canvas);
    const outCanvas = applyImageRotation(canvas, index);
    const blob = await blobFromCanvas(outCanvas, 'image/png');
    const old = bgProcessed.get(index);
    if (old?.url) URL.revokeObjectURL(old.url);
    bgProcessed.set(index, {
      blob,
      url: URL.createObjectURL(blob),
      name: `${safeBaseName(file.name)}-sem-fundo.png`
    });
    await renderBackgroundPreview(false);
    showStatus(`<b>Fundo removido.</b><br>Arquivo pronto: ${escapeHtml(safeBaseName(file.name))}-sem-fundo.png`);
  } catch (error) {
    console.error(error);
    showStatus(`<b>Não foi possível remover o fundo.</b><br>${error.message || error}`);
  }
};

window.downloadBackgroundAt = (index) => {
  const item = bgProcessed.get(index);
  if (!item) return;
  downloadBlob(item.blob, item.name, 'image/png');
};

async function renderImageConvertPreview() {
  const format = getValue('outputFormat') || 'image/png';
  const quality = Number(getValue('quality') || 0.92);
  const cards = [];
  const limit = files.length;
  for (let i = 0; i < limit; i++) {
    const file = files[i];
    const img = await loadImage(file);
    if (format === 'image/x-icon') {
      const size = Number(getValue('icoSize') || 256);
      const canvas = drawToCanvas(img, size, size, null, true);
      cards.push(makePreviewCard(`${file.name} • ICO`, applyImageRotation(canvas, i), `${size}×${size}${imageRotations.get(i) ? ` • ${imageRotations.get(i)}°` : ''}`, getImagePreviewActions(i))); 
      continue;
    }
    const fill = format === 'image/jpeg' ? '#ffffff' : null;
    const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, fill);
    const rotatedCanvas = applyImageRotation(canvas, i);
    const blob = await blobFromCanvas(rotatedCanvas, format, quality);
    const url = URL.createObjectURL(blob);
    dynamicPreviewUrls.push(url);
    const image = document.createElement('img');
    image.src = url;
    image.alt = file.name;
    cards.push(makePreviewCard(`${file.name} • ${extFromMime(format).toUpperCase()}`, image, `${formatBytes(blob.size)}${imageRotations.get(i) ? ` • ${imageRotations.get(i)}°` : ''}`, getImagePreviewActions(i)));
  }
  setPreviewGrid(cards, '', true);
}

async function renderImageResizePreview() {
  const [wRaw, hRaw] = (getValue('resizePreset') || '1024x1024').split('x');
  const width = Number(wRaw), height = Number(hRaw);
  const cards = [];
  const limit = files.length;
  for (let i = 0; i < limit; i++) {
    const file = files[i];
    const img = await loadImage(file);
    const format = originalOrChosenFormat(file, getValue('resizeFormat'));
    const fill = format === 'image/jpeg' ? '#ffffff' : null;
    const canvas = drawToCanvas(img, width, height, fill, true);
    cards.push(makePreviewCard(`${file.name} • redimensionada`, applyImageRotation(canvas, i), `${width}×${height}${imageRotations.get(i) ? ` • ${imageRotations.get(i)}°` : ''}`, getImagePreviewActions(i)));
  }
  setPreviewGrid(cards, '', true);
}

async function renderImageCompressPreview() {
  const format = getValue('compressFormat') || 'image/jpeg';
  const quality = Number(getValue('compressQuality') || 0.78);
  const cards = [];
  const limit = files.length;
  for (let i = 0; i < limit; i++) {
    const file = files[i];
    const img = await loadImage(file);
    const fill = format === 'image/jpeg' ? '#ffffff' : null;
    const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, fill);
    const rotatedCanvas = applyImageRotation(canvas, i);
    const blob = await blobFromCanvas(rotatedCanvas, format, quality);
    const url = URL.createObjectURL(blob);
    dynamicPreviewUrls.push(url);
    const image = document.createElement('img');
    image.src = url;
    image.alt = file.name;
    const reduction = file.size ? (((file.size - blob.size) / file.size) * 100).toFixed(1) : '0.0';
    cards.push(makePreviewCard(`${file.name} • comprimida`, image, `${formatBytes(blob.size)} • ${reduction}%${imageRotations.get(i) ? ` • ${imageRotations.get(i)}°` : ''}`, getImagePreviewActions(i)));
  }
  setPreviewGrid(cards, '', true);
}


function rotateCanvas(canvas, angle = 0) {
  const normalized = ((Number(angle) || 0) % 360 + 360) % 360;
  if (!normalized) return canvas;
  const out = document.createElement('canvas');
  const swap = normalized === 90 || normalized === 270;
  out.width = swap ? canvas.height : canvas.width;
  out.height = swap ? canvas.width : canvas.height;
  const ctx = out.getContext('2d');
  ctx.translate(out.width / 2, out.height / 2);
  ctx.rotate(normalized * Math.PI / 180);
  ctx.drawImage(canvas, -canvas.width / 2, -canvas.height / 2);
  return out;
}

function applyImageRotation(canvas, index) {
  return rotateCanvas(canvas, imageRotations.get(index) || 0);
}

function getImagePreviewActions(index) {
  const download = `<button type="button" class="preview-action-btn download" onclick="downloadPreviewAt(${index})"><i class='bx bx-download'></i> Baixar</button>`;
  const rotate = `<button type="button" class="preview-action-btn" onclick="rotateImageAt(${index})"><i class='bx bx-rotate-right'></i> Girar</button>`;
  const redo = `<button type="button" class="preview-action-btn" onclick="refazerPreviewAt(${index})"><i class='bx bx-refresh'></i> Refazer</button>`;
  const clear = `<button type="button" class="preview-action-btn danger" onclick="limparPreviewAt(${index})"><i class='bx bx-trash'></i> Limpar</button>`;
  return `${download}${rotate}${redo}${clear}`;
}

window.rotateImageAt = (index) => {
  imageRotations.set(index, ((imageRotations.get(index) || 0) + 90) % 360);
  requestPreviewUpdate(true);
};


async function createIcoBlobFromCanvas(canvas) {
  const pngBlob = await blobFromCanvas(canvas, 'image/png');
  const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
  const header = new ArrayBuffer(22);
  const dv = new DataView(header);
  dv.setUint16(0, 0, true); dv.setUint16(2, 1, true); dv.setUint16(4, 1, true);
  dv.setUint8(6, canvas.width >= 256 ? 0 : canvas.width); dv.setUint8(7, canvas.height >= 256 ? 0 : canvas.height);
  dv.setUint8(8, 0); dv.setUint8(9, 0); dv.setUint16(10, 1, true); dv.setUint16(12, 32, true);
  dv.setUint32(14, pngBytes.length, true); dv.setUint32(18, 22, true);
  return new Blob([header, pngBytes], { type: 'image/x-icon' });
}

async function buildPreviewPdfBlob() {
  if (!window.PDFLib || !files.length) return null;
  const { PDFDocument, StandardFonts, rgb, degrees } = PDFLib;
  if (toolKey === 'merge') {
    const merged = await PDFDocument.create();
    for (const file of files) {
      const src = await PDFDocument.load(await file.arrayBuffer());
      const pages = await merged.copyPages(src, src.getPageIndices());
      pages.forEach(p => merged.addPage(p));
    }
    return new Blob([await merged.save()], { type: 'application/pdf' });
  }
  if (toolKey === 'split') {
    const src = await PDFDocument.load(await files[0].arrayBuffer());
    const out = await PDFDocument.create();
    const total = src.getPageCount();
    const selected = Array.from(splitSelectedPages).sort((a,b)=>a-b);
    const indices = (splitManualSelection && selected.length) ? selected : (getValue('splitMode') === 'single' ? [0] : (parseRanges(getValue('ranges'), total).length ? parseRanges(getValue('ranges'), total) : [0]));
    const pages = await out.copyPages(src, indices);
    pages.forEach(p => out.addPage(p));
    return new Blob([await out.save()], { type: 'application/pdf' });
  }
  if (toolKey === 'rotate') {
    const doc = await PDFDocument.load(await files[0].arrayBuffer());
    const angle = rotateAngles.get(0) ?? Number(getValue('degrees') || 0);
    doc.getPages().forEach(page => page.setRotation(degrees(angle)));
    return new Blob([await doc.save()], { type: 'application/pdf' });
  }
  if (toolKey === 'watermark') {
    const doc = await PDFDocument.load(await files[0].arrayBuffer());
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    const text = getValue('watermarkText') || 'CONFIDENCIAL';
    const opacity = Number(getValue('opacity') || 0.28);
    const fontSize = Number(getValue('fontSize') || 46);
    const pos = getValue('position') || 'center';
    doc.getPages().forEach(page => {
      const [x, y] = watermarkPosition(page, text, fontSize, pos);
      page.drawText(text, { x, y, size: fontSize, font, color: hexToPdfRgb(getValue('enableWatermarkColor') ? getValue('watermarkColor') : '#f02484'), opacity, rotate: pos === 'center' ? degrees(-28) : degrees(0) });
    });
    return new Blob([await doc.save()], { type: 'application/pdf' });
  }
  return new Blob([await files[0].arrayBuffer()], { type: 'application/pdf' });
}


function hexToPdfRgb(hex) {
  const clean = String(hex || '#f02484').replace('#','');
  const r = parseInt(clean.slice(0,2),16)/255;
  const g = parseInt(clean.slice(2,4),16)/255;
  const b = parseInt(clean.slice(4,6),16)/255;
  return PDFLib.rgb(isNaN(r)?0.94:r, isNaN(g)?0.13:g, isNaN(b)?0.52:b);
}

async function updateSplitPageSelector() {
  const el = document.getElementById('splitPageSelector');
  if (!el || toolKey !== 'split' || !files.length || !window.PDFLib) { if (el) el.innerHTML=''; return; }
  try {
    const doc = await PDFLib.PDFDocument.load(await files[0].arrayBuffer());
    splitTotalPages = doc.getPageCount();
    if (!splitSelectedPages.size) for (let i=0;i<splitTotalPages;i++) splitSelectedPages.add(i);
    el.innerHTML = `<div class="split-selector-head"><strong>Selecionar páginas</strong><span>Marque as páginas que devem constar no PDF dividido.</span></div><div class="page-toggle-grid">${Array.from({length: splitTotalPages}, (_,i)=>`<button type="button" class="page-toggle ${splitSelectedPages.has(i)?'active':''}" onclick="toggleSplitPage(${i})">${i+1}</button>`).join('')}</div>`;
  } catch (e) { console.warn(e); }
}
window.toggleSplitPage = (i) => { splitManualSelection = true; if (splitSelectedPages.has(i)) splitSelectedPages.delete(i); else splitSelectedPages.add(i); updateSplitPageSelector(); requestPreviewUpdate(); };

window.setRotateAngle = (index, angle) => { rotateAngles.set(index, angle); updateFileList(); requestPreviewUpdate(true); };

window.applySingleFile = async (index) => {
  if (!files[index]) return;
  try {
    if (toolKey === 'imageBgRemove') {
      await processBackgroundAt(index);
      showStatus(`<b>Aplicado no item.</b><br>${escapeHtml(files[index].name)}`);
      return;
    }
    await requestPreviewUpdate(true);
    showStatus(`<b>Prévia atualizada para o item.</b><br>${escapeHtml(files[index].name)}`);
  } catch (error) {
    console.error(error);
    showStatus(`<b>Não foi possível aplicar no item.</b><br>${error.message || error}`);
  }
};
window.undoSingleFile = async (index) => {
  if (!files[index]) return;
  const processed = bgProcessed.get(index);
  if (processed?.url) URL.revokeObjectURL(processed.url);
  bgProcessed.delete(index);
  imageRotations.set(index, 0);
  await requestPreviewUpdate(true);
  showStatus(`<b>Ações desfeitas no item.</b><br>${escapeHtml(files[index].name)}`);
};

async function renderRotatePdfPreview() {
  const { PDFDocument, degrees } = PDFLib;
  const cards = [];
  for (let i=0;i<files.length;i++) {
    const file = files[i];
    const angle = rotateAngles.get(i) ?? Number(getValue('degrees') || 0);
    const doc = await PDFDocument.load(await file.arrayBuffer());
    doc.getPages().forEach(page => page.setRotation(degrees(angle)));
    const blob = new Blob([await doc.save()], { type:'application/pdf' });
    await renderPdfBlobToCards(blob, `${file.name} • ${angle}°`, cards);
  }
  setPreviewGrid(cards, '', true);
}

async function renderPdfBlobToCards(blob, title, cards) {
  if (!window.pdfjsLib) return;
  const data = new Uint8Array(await blob.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data }).promise;
  const totalPages = pdf.numPages;
  const limit = Math.min(totalPages, 12);
  for (let pageNo=1; pageNo<=limit; pageNo++) {
    const page = await pdf.getPage(pageNo);
    const vp = page.getViewport({scale:1});
    const scale = Math.min(1.3, Math.max(.8, 420/vp.width));
    const viewport = page.getViewport({scale});
    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width); canvas.height = Math.floor(viewport.height);
    await page.render({canvasContext: canvas.getContext('2d'), viewport}).promise;
    cards.push(makePreviewCard(`${title} • Página ${pageNo}`, canvas, `${pageNo}/${totalPages}`, getPdfPageActions(0, pageNo-1, true, totalPages), {fileIndex:0, pageNo, title}));
  }
}


window.downloadPdfPage = async (fileIndex, pageIndex) => {
  try {
    const file = files[fileIndex];
    if (!file || !window.PDFLib) return;
    const { PDFDocument, degrees } = PDFLib;
    const src = await PDFDocument.load(await file.arrayBuffer());
    const out = await PDFDocument.create();
    const [page] = await out.copyPages(src, [pageIndex]);
    page.setRotation(degrees(effectiveRotateAngle(fileIndex, pageIndex)));
    out.addPage(page);
    const blob = new Blob([await out.save()], { type: 'application/pdf' });
    downloadBlob(blob, `${safeBaseName(file.name)}-pagina-${String(pageIndex + 1).padStart(2, '0')}.pdf`, 'application/pdf');
  } catch (error) {
    console.error(error);
    showStatus(`<b>Não foi possível baixar a página.</b><br>${error.message || error}`);
  }
};

window.openPdfPageModal = async ({blob, pageNo, title, fileIndex}) => {
  const modal = document.getElementById('pdfPageModal');
  const content = document.getElementById('pdfModalContent');
  if (!modal || !content || !window.pdfjsLib) return;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden','false');
  content.innerHTML = '<p class="modal-loading">Carregando página...</p>';
  const sourceBlob = blob || new Blob([await files[fileIndex].arrayBuffer()], { type: 'application/pdf' });
  const pdf = await pdfjsLib.getDocument({data:new Uint8Array(await sourceBlob.arrayBuffer())}).promise;
  const page = await pdf.getPage(pageNo);
  const rotation = fileIndex != null ? effectiveRotateAngle(fileIndex, pageNo - 1) : 0;
  const vp = page.getViewport({scale:1, rotation});
  const scale = Math.min(2.2, Math.max(1, (window.innerWidth*0.82)/vp.width));
  const viewport = page.getViewport({scale, rotation});
  const canvas = document.createElement('canvas');
  canvas.width = Math.floor(viewport.width); canvas.height = Math.floor(viewport.height);
  await page.render({canvasContext: canvas.getContext('2d'), viewport}).promise;
  content.innerHTML = `<h3>${escapeHtml(title)} • Página ${pageNo}</h3>`;
  content.appendChild(canvas);
};
window.closePdfPageModal = () => { const m=document.getElementById('pdfPageModal'); if(m){m.classList.remove('show');m.setAttribute('aria-hidden','true');} };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePdfPageModal(); });

window.downloadPreviewAt = async (index) => {
  try {
    if (tool.fileKind === 'image' && files[index]) {
      const file = files[index];
      const img = await loadImage(file);
      let canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, null);
      canvas = applyImageRotation(canvas, index);
      const type = file.type && file.type.startsWith('image/') ? file.type : 'image/png';
      const blob = await blobFromCanvas(canvas, type === 'image/jpeg' ? 'image/jpeg' : 'image/png', 0.92);
      return downloadBlob(blob, `${safeBaseName(file.name)}-preview.${type === 'image/jpeg' ? 'jpg' : 'png'}`, blob.type);
    }
    if (tool.fileKind === 'pdf') {
      // Fallback: if this index maps to a file, download the whole source. Page cards use downloadPdfPage().
      const file = files[index] || files[0];
      if (file) downloadBlob(file, file.name, 'application/pdf');
    }
  } catch (error) {
    console.error(error);
    showStatus(`<b>Não foi possível baixar a prévia.</b><br>${error.message || error}`);
  }
};
window.refazerPreviewAt = (index) => { requestPreviewUpdate(true); };
window.limparPreviewAt = (index) => { removeFile(index); };
window.clearBackgroundAt = (index) => { const item=bgProcessed.get(index); if(item?.url) URL.revokeObjectURL(item.url); bgProcessed.delete(index); renderBackgroundPreview(false); };
window.downloadOriginalImageAt = (index) => { const file=files[index]; if(file) downloadBlob(file, file.name, file.type || 'image/png'); };

async function processFiles() {
  try {
    if (!ensureFiles(toolKey === 'merge' ? 2 : 1)) return;
    showStatus('Processando...');
    const map = {
      merge: mergePDFs,
      split: splitPDF,
      rotate: rotatePDFs,
      watermark: watermarkPDFs,
      imageConvert: convertImages,
      imageResize: resizeImages,
      imageCompress: compressImages,
      imageBgRemove: removeImageBackgrounds
    };
    await map[toolKey]();
  } catch (error) {
    console.error(error);
    showStatus(`<b>Não foi possível processar.</b><br>${error.message || error}`);
  }
}

async function mergePDFs() {
  const { PDFDocument, degrees } = PDFLib;
  const merged = await PDFDocument.create();
  for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
    const file = files[fileIndex];
    const src = await PDFDocument.load(await file.arrayBuffer());
    const pageIndices = src.getPageIndices().filter(pageIndex => shouldIncludePdfPage(fileIndex, pageIndex, src.getPageCount()));
    const pages = await merged.copyPages(src, pageIndices);
    pages.forEach((p, idx) => { const originalIndex = pageIndices[idx]; p.setRotation(degrees(effectiveRotateAngle(fileIndex, originalIndex))); merged.addPage(p); });
  }
  const blob = new Blob([await merged.save()], { type: 'application/pdf' });
  downloadBlob(blob, 'orbit-tools-juntado.pdf', 'application/pdf');
  await renderPdfToolPreview();
  showStatus(`<b>PDF juntado com sucesso.</b><br>Arquivos combinados: ${files.length}.`);
}

function parseRanges(text, total) {
  const parts = String(text || '').split(',').map(p => p.trim()).filter(Boolean);
  const pages = [];
  for (const part of parts) {
    if (part.includes('-')) {
      const [a, b] = part.split('-').map(n => parseInt(n.trim(), 10));
      if (!a || !b || a > b) continue;
      for (let i = a; i <= b; i++) if (i >= 1 && i <= total) pages.push(i - 1);
    } else {
      const n = parseInt(part, 10);
      if (n >= 1 && n <= total) pages.push(n - 1);
    }
  }
  return [...new Set(pages)];
}

async function splitPDF() {
  const { PDFDocument, degrees } = PDFLib;
  const src = await PDFDocument.load(await files[0].arrayBuffer());
  const total = src.getPageCount();
  const mode = getValue('splitMode');
  if (mode === 'single') {
    const items = [];
    for (let i = 0; i < total; i++) {
      const out = await PDFDocument.create();
      const [page] = await out.copyPages(src, [i]);
      page.setRotation(degrees(effectiveRotateAngle(0, i)));
      if (getPageEdit(0, i).hidden) continue;
      out.addPage(page);
      items.push({ name: `pagina-${String(i + 1).padStart(2, '0')}.pdf`, blob: new Blob([await out.save()], { type: 'application/pdf' }), type: 'application/pdf' });
    }
    await packageResults(items, `${safeBaseName(files[0].name)}-paginas.zip`);
    await renderPdfToolPreview();
    showStatus(`<b>PDF dividido com sucesso.</b><br>${total} página(s) exportadas em ZIP.`);
    return;
  }
  const selected = Array.from(splitSelectedPages).sort((a,b)=>a-b);
  const indices = (splitManualSelection && selected.length) ? selected : parseRanges(getValue('ranges'), total);
  if (!indices.length) {
    showStatus(`Informe páginas válidas. O PDF possui ${total} página(s).`);
    return;
  }
  const finalIndices = indices.filter(i => !getPageEdit(0, i).hidden);
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, finalIndices);
  pages.forEach((p, idx) => { p.setRotation(degrees(effectiveRotateAngle(0, finalIndices[idx]))); out.addPage(p); });
  const blob = new Blob([await out.save()], { type: 'application/pdf' });
  downloadBlob(blob, `${safeBaseName(files[0].name)}-dividido.pdf`, 'application/pdf');
  await renderPdfToolPreview();
  showStatus(`<b>PDF dividido com sucesso.</b><br>Páginas exportadas: ${indices.map(i => i + 1).join(', ')}.`);
}

async function rotatePDFs() {
  const { PDFDocument, degrees } = PDFLib;
  const items = [];
  for (let i=0;i<files.length;i++) {
    const file = files[i];
    const src = await PDFDocument.load(await file.arrayBuffer());
    const out = await PDFDocument.create();
    const indices = src.getPageIndices().filter(pageIndex => !getPageEdit(i, pageIndex).hidden);
    const pages = await out.copyPages(src, indices);
    pages.forEach((page, idx) => { page.setRotation(degrees(effectiveRotateAngle(i, indices[idx]))); out.addPage(page); });
    const angle = rotateAngles.get(i) ?? Number(getValue('degrees') || 0);
    items.push({ name: `${safeBaseName(file.name)}-girado-${angle}.pdf`, blob: new Blob([await out.save()], { type: 'application/pdf' }), type: 'application/pdf' });
  }
  await packageResults(items, `pdfs-girados.zip`);
  await renderPdfToolPreview();
  showStatus(`<b>PDF(s) girado(s) com sucesso.</b><br>Direções por arquivo e páginas aplicadas.`);
}

function watermarkPosition(page, text, size, pos) {
  const { width, height } = page.getSize();
  const approxWidth = text.length * size * 0.55;
  const margin = 40;
  const map = {
    center: [(width - approxWidth) / 2, (height - size) / 2],
    'top-left': [margin, height - margin - size],
    'top-right': [width - approxWidth - margin, height - margin - size],
    'bottom-left': [margin, margin],
    'bottom-right': [width - approxWidth - margin, margin]
  };
  return map[pos] || map.center;
}

async function watermarkPDFs() {
  const { PDFDocument, StandardFonts, degrees } = PDFLib;
  const text = getValue('watermarkText') || 'CONFIDENCIAL';
  const opacity = Number(getValue('opacity') || 0.28);
  const fontSize = Number(getValue('fontSize') || 46);
  const pos = getValue('position') || 'center';
  const items = [];
  for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
    const file = files[fileIndex];
    const src = await PDFDocument.load(await file.arrayBuffer());
    const out = await PDFDocument.create();
    const font = await out.embedFont(StandardFonts.HelveticaBold);
    const visibleIndices = src.getPageIndices().filter(pageIndex => !getPageEdit(fileIndex, pageIndex).hidden);
    const pages = await out.copyPages(src, visibleIndices);
    pages.forEach((page, idx) => {
      const originalIndex = visibleIndices[idx];
      const extraRotation = effectiveRotateAngle(fileIndex, originalIndex);
      if (extraRotation) page.setRotation(degrees(extraRotation));
      const [x, y] = watermarkPosition(page, text, fontSize, pos);
      page.drawText(text, { x, y, size: fontSize, font, color: hexToPdfRgb(getValue('enableWatermarkColor') ? getValue('watermarkColor') : '#f02484'), opacity, rotate: pos === 'center' ? degrees(-28) : degrees(0) });
      out.addPage(page);
    });
    items.push({ name: `${safeBaseName(file.name)}-marca-dagua.pdf`, blob: new Blob([await out.save()], { type: 'application/pdf' }), type: 'application/pdf' });
  }
  await packageResults(items, 'pdfs-com-marca-dagua.zip');
  await renderPdfToolPreview();
  showStatus(`<b>Marca d'água aplicada com sucesso.</b><br>Texto utilizado: ${escapeHtml(text)}.`);
}

async function convertImages() {
  const format = getValue('outputFormat') || 'image/png';
  const quality = Number(getValue('quality') || 0.92);
  const icoSize = Number(getValue('icoSize') || 256);
  const items = [];
  for (const file of files) {
    const img = await loadImage(file);
    if (format === 'image/x-icon') {
      const canvas = drawToCanvas(img, icoSize, icoSize, null, true);
      const blob = await createIcoBlobFromCanvas(canvas);
      items.push({ name: `${safeBaseName(file.name)}.ico`, blob, type: 'image/x-icon' });
      continue;
    }
    const fillColor = format === 'image/jpeg' ? '#ffffff' : null;
    const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, fillColor);
    const blob = await blobFromCanvas(canvas, format, quality);
    items.push({ name: `${safeBaseName(file.name)}.${extFromMime(format)}`, blob, type: format });
  }
  await packageResults(items, 'imagens-convertidas.zip');
  await renderImageConvertPreview();
  showStatus(`<b>Imagem(ns) convertida(s) com sucesso.</b><br>Formato de saída: ${format}.`);
}

function originalOrChosenFormat(file, forced) {
  if (forced && forced !== 'auto') return forced;
  const name = file.name.toLowerCase();
  if (name.endsWith('.png')) return 'image/png';
  if (name.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
}

async function resizeImages() {
  const [wRaw, hRaw] = (getValue('resizePreset') || '1024x1024').split('x');
  const width = Number(wRaw), height = Number(hRaw);
  const forcedFormat = getValue('resizeFormat');
  const quality = Number(getValue('resizeQuality') || 0.92);
  const items = [];
  for (const file of files) {
    const img = await loadImage(file);
    const format = originalOrChosenFormat(file, forcedFormat);
    const fill = format === 'image/jpeg' ? '#ffffff' : null;
    const canvas = drawToCanvas(img, width, height, fill, true);
    const blob = await blobFromCanvas(canvas, format, quality);
    items.push({ name: `${safeBaseName(file.name)}-${width}x${height}.${extFromMime(format)}`, blob, type: format });
  }
  await packageResults(items, 'imagens-redimensionadas.zip');
  await renderImageResizePreview();
  showStatus(`<b>Imagem(ns) redimensionada(s) com sucesso.</b><br>Dimensão aplicada: ${width} × ${height}px.`);
}

async function compressImages() {
  const format = getValue('compressFormat') || 'image/jpeg';
  const quality = Number(getValue('compressQuality') || 0.78);
  const items = [];
  let before = 0, after = 0;
  for (const file of files) {
    const img = await loadImage(file);
    const fill = format === 'image/jpeg' ? '#ffffff' : null;
    const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, fill);
    const blob = await blobFromCanvas(canvas, format, quality);
    before += file.size; after += blob.size;
    items.push({ name: `${safeBaseName(file.name)}-otimizada.${extFromMime(format)}`, blob, type: format });
  }
  await packageResults(items, 'imagens-comprimidas.zip');
  await renderImageCompressPreview();
  const reduction = before ? (((before - after) / before) * 100).toFixed(1) : '0.0';
  showStatus(`<b>Compressão concluída.</b><br>Tamanho total antes: ${formatBytes(before)} • depois: ${formatBytes(after)} • redução: ${reduction}%`);
}

async function removeImageBackgrounds() {
  const items = [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const img = await loadImage(file);
    const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, null);
    removeBackgroundSmart(canvas);
    const blob = await blobFromCanvas(canvas, 'image/png');
    const old = bgProcessed.get(i);
    if (old?.url) URL.revokeObjectURL(old.url);
    const name = `${safeBaseName(file.name)}-sem-fundo.png`;
    const url = URL.createObjectURL(blob);
    bgProcessed.set(i, { blob, url, name });
    items.push({ name, blob, type: 'image/png' });
  }
  await packageResults(items, 'imagens-sem-fundo.zip');
  await renderBackgroundPreview(true);
  showStatus(`<b>Remoção de fundo concluída.</b><br>Saída gerada em PNG transparente.`);
}
