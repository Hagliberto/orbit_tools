const HOME_TOOL_ICONS = [
  ['bx-git-merge', '#38d39f'],
  ['bx-cut', '#4cc9f0'],
  ['bx-rotate-right', '#ff9f43'],
  ['bx-droplet', '#ff5ca8'],
  ['bx-sort-a-z', '#ef6f5e'],
  ['bx-scan', '#ef6f5e'],
  ['bx-edit-alt', '#b565a7'],
  ['bx-list-ol', '#b565a7'],
  ['bx-crop', '#b565a7'],
  ['bx-image-alt', '#8b5cf6'],
  ['bx-expand-alt', '#22d3ee'],
  ['bx-collapse-alt', '#fbbf24'],
  ['bx-eraser', '#f87171'],
  ['bx-images', '#06b6d4'],
  ['bx-lock-alt', '#f59e0b'],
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
      { type: 'toggle', key: 'position', label: 'Posição', value: 'center', choices: [['center', 'Centro'], ['top-left', 'Topo E.'], ['top-center', 'Topo'], ['top-right', 'Topo D.'], ['bottom-left', 'Inf. E.'], ['bottom-center', 'Inferior'], ['bottom-right', 'Inf. D.']] },
      { type: 'checkbox', key: 'enableWatermarkColor', label: 'Escolher cor da marca', value: false },
      { type: 'color-palette', key: 'watermarkColor', label: "Cor da marca d'água", value: '#f02484' },
      { type: 'range', key: 'opacity', label: 'Transparência', value: '0.28', min: '0.05', max: '0.8', step: '0.01' },
      { type: 'number', key: 'fontSize', label: 'Tamanho da fonte', value: '46' }
    ],
    notice: 'A marca d’água desta versão é em texto, ideal para identificações como “Confidencial”, “Rascunho” e similares.'
  },
  organize: {
    title: 'Organizar PDF',
    category: 'PDF',
    icon: 'bx-sort-a-z',
    color: '#ef6f5e',
    multiple: true,
    accepts: '.pdf',
    fileKind: 'pdf',
    action: 'Organizar PDF',
    description: 'Ordene páginas, oculte o que não deve entrar no arquivo final, gire páginas individualmente e gere um novo PDF organizado.',
    steps: ['Envie um ou mais PDFs.', 'Use a prévia para girar, ocultar ou exibir páginas.', 'Baixe o PDF final organizado.'],
    options: [
      { type: 'toggle', key: 'organizeMode', label: 'Saída', value: 'single', choices: [['single', 'PDF único'], ['zip', 'Separar por arquivo']] }
    ]
  },
  scanPdf: {
    title: 'Digitalizar em PDF',
    category: 'PDF',
    icon: 'bx-scan',
    color: '#ef6f5e',
    multiple: true,
    accepts: '.png,.jpg,.jpeg,.webp',
    fileKind: 'image',
    action: 'Gerar PDF',
    description: 'Transforme imagens capturadas ou digitalizadas em um arquivo PDF, com páginas ajustadas automaticamente.',
    steps: ['Envie fotos ou digitalizações.', 'Escolha orientação e tamanho da página.', 'Gere um PDF com as imagens selecionadas.'],
    options: [
      { type: 'toggle', key: 'scanPageSize', label: 'Tamanho da página', value: 'a4', choices: [['a4', 'A4'], ['letter', 'Carta'], ['image', 'Tamanho da imagem']] },
      { type: 'toggle', key: 'scanOrientation', label: 'Orientação', value: 'auto', choices: [['auto', 'Auto'], ['portrait', 'Retrato'], ['landscape', 'Paisagem']] }
    ]
  },
  editPdf: {
    title: 'Editar PDF',
    category: 'PDF',
    icon: 'bx-edit-alt',
    color: '#b565a7',
    multiple: true,
    accepts: '.pdf',
    fileKind: 'pdf',
    action: 'Aplicar edição',
    description: 'Adicione texto simples sobre o PDF, escolhendo posição, tamanho, cor e transparência.',
    steps: ['Envie um ou mais PDFs.', 'Digite o texto e escolha o posicionamento.', 'Visualize e gere o PDF editado.'],
    options: [
      { type: 'text', key: 'editText', label: 'Texto a adicionar', value: 'Texto de exemplo', full: true },
      { type: 'toggle', key: 'editPosition', label: 'Posição', value: 'center', choices: [['center', 'Centro'], ['top-left', 'Topo E.'], ['top-center', 'Topo'], ['top-right', 'Topo D.'], ['bottom-left', 'Inf. E.'], ['bottom-center', 'Inferior'], ['bottom-right', 'Inf. D.']] },
      { type: 'color-palette', key: 'editColor', label: 'Cor do texto', value: '#b565a7' },
      { type: 'number', key: 'editFontSize', label: 'Tamanho da fonte', value: '32' },
      { type: 'range', key: 'editOpacity', label: 'Transparência', value: '0.85', min: '0.1', max: '1', step: '0.01' }
    ]
  },
  pageNumbers: {
    title: 'Números de página',
    category: 'PDF',
    icon: 'bx-list-ol',
    color: '#b565a7',
    multiple: true,
    accepts: '.pdf',
    fileKind: 'pdf',
    action: 'Numerar páginas',
    description: 'Adicione numeração de páginas em PDFs, escolhendo posição, início da contagem, tamanho e cor.',
    steps: ['Envie um ou mais PDFs.', 'Configure posição, início e aparência.', 'Baixe o PDF numerado.'],
    options: [
      { type: 'toggle', key: 'pageNumberPosition', label: 'Posição', value: 'bottom-center', choices: [['bottom-left', 'Inf. E.'], ['bottom-center', 'Centro'], ['bottom-right', 'Inf. D.'], ['top-center', 'Topo']] },
      { type: 'number', key: 'pageNumberStart', label: 'Iniciar em', value: '1' },
      { type: 'number', key: 'pageNumberSize', label: 'Tamanho da fonte', value: '12' },
      { type: 'color-palette', key: 'pageNumberColor', label: 'Cor da numeração', value: '#b565a7' }
    ]
  },
  cropPdf: {
    title: 'Recortar PDF',
    category: 'PDF',
    icon: 'bx-crop',
    color: '#b565a7',
    multiple: true,
    accepts: '.pdf',
    fileKind: 'pdf',
    action: 'Recortar PDF',
    description: 'Recorte margens de páginas do PDF informando valores para topo, base, esquerda e direita.',
    steps: ['Envie um ou mais PDFs.', 'Informe as margens que deseja recortar.', 'Visualize e baixe o documento ajustado.'],
    options: [
      { type: 'number', key: 'cropTop', label: 'Topo', value: '20' },
      { type: 'number', key: 'cropBottom', label: 'Base', value: '20' },
      { type: 'number', key: 'cropLeft', label: 'Esquerda', value: '20' },
      { type: 'number', key: 'cropRight', label: 'Direita', value: '20' }
    ]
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
const DEFAULT_PREVIEW_PAGE_SIZE = 4;
let previewPageSize = DEFAULT_PREVIEW_PAGE_SIZE;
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
let processingTimer = null;
let processingCancelled = false;
let imageCropRects = new Map();
let pdfCustomOrder = [];
let pdfCropRects = new Map();
let dragPreviewIndex = null;
let dragFileIndex = null;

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
        <button type="button" class="controls-trigger" onclick="openToolControls()" title="Abrir opções da ferramenta" aria-label="Abrir opções da ferramenta"><i class='bx bx-slider-alt'></i></button>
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
      <aside class="control-panel" id="toolControlsPanel" aria-hidden="true">
        <div class="control-panel-head">
          <strong>Opções da ferramenta</strong>
          <button type="button" class="icon-btn" onclick="closeToolControls()" title="Fechar opções"><i class='bx bx-x'></i></button>
        </div>
        <details class="files-expander">
          <summary>
            <div>
              <strong>Arquivos carregados</strong>
              <span id="filesCountLabel">0 arquivo(s)</span>
            </div>
            <i class='bx bx-chevron-down'></i>
          </summary>
          <div class="file-list" id="fileList"></div>
        </details>

        <div class="tool-quick-panel">
          <div class="options-grid">${renderOptions()}</div>
          <div id="splitPageSelector" class="split-page-selector"></div>
          <div class="actions">
            <button class="primary-btn" id="processBtn"><i class='bx bx-play-circle'></i> ${tool.action}</button>
            <button class="ghost-btn" id="clearBtn"><i class='bx bx-trash'></i> Limpar tudo</button>
          </div>
          <details class="status-expander" id="statusWrap">
            <summary>Status</summary>
            <div class="status" id="statusBox"></div>
          </details>
        </div>
      </aside>

      <section class="card preview-column">
        <details class="preview-expander" open>
          <summary><div class="preview-summary-left"><span class="preview-kicker">Prévia</span><span class="preview-title">Visualização do resultado</span><span class="preview-hint">${tool.fileKind === 'pdf' ? 'Clique em uma página do PDF para abrir em modal, arraste miniaturas para reordenar e use os controles de cada item para ajustes individuais.' : 'Acompanhe a prévia em tempo real, arraste as miniaturas para reordenar e use os controles de cada item para ações rápidas.'}</span></div><span class="preview-summary-indicator"><i class='bx bx-chevron-down'></i></span></summary>
          <div class="preview-panel"><div class="preview-box" id="previewBox"><span style="color: rgba(226,232,240,.65)">A prévia aparecerá aqui assim que houver arquivos carregados.</span></div></div>
        </details>
      </section>
    </section>

    <div class="controls-backdrop" id="toolControlsBackdrop" onclick="closeToolControls()"></div>
    <div class="pdf-page-modal" id="pdfPageModal" aria-hidden="true"><div class="pdf-page-modal-card"><button class="modal-close" onclick="closePdfPageModal()"><i class='bx bx-x'></i></button><div id="pdfModalContent"></div></div></div>
    <div class="magic-eraser-modal" id="magicEraserModal" aria-hidden="true">
      <div class="magic-eraser-card">
        <button class="modal-close" onclick="closeMagicEraser()"><i class='bx bx-x'></i></button>
        <div class="magic-eraser-head compact-magic-head">
          <div class="magic-controls wide-magic-controls">
            <span class="preview-kicker magic-kicker">Borracha mágica</span>
            <div class="magic-help" id="magicHelpBox">
              <button type="button" class="magic-help-btn" id="magicHelpBtn" aria-label="Ajuda da Borracha Mágica">?</button>
              <div class="magic-help-popover" id="magicHelpPopover">
                <strong>Como usar a Borracha Mágica</strong>
                <p><b>Apagar:</b> use para remover partes do fundo que sobraram após a remoção automática. Ajuste o tamanho do pincel para áreas grandes ou detalhes finos.</p>
                <p><b>Devolver:</b> use para recuperar partes importantes da imagem que foram apagadas por engano, como cabelo, bordas, roupa, logotipo ou objetos pequenos.</p>
                <p><b>Laço magnético:</b> clique em pontos ao redor da área que deseja remover. Com a opção <b>Magnético</b> ativada, o laço tenta se aproximar das bordas de maior contraste. Use <b>Aplicar laço</b> para remover a área marcada.</p>
                <p><b>Limpar laço:</b> remove apenas a seleção atual do laço, sem alterar a imagem.</p>
                <p><b>Zoom:</b> aproxime a imagem para retocar detalhes com mais precisão.</p>
                <p><b>Aplicar retoque:</b> salva o ajuste feito na prévia para que o botão Baixar use a versão editada.</p>
              </div>
            </div>
            <button class="toggle-btn active" id="magicEraseBtn" onclick="setMagicMode('erase')">Apagar</button>
            <button class="toggle-btn" id="magicRestoreBtn" onclick="setMagicMode('restore')">Devolver</button>
            <button class="toggle-btn" id="magicLassoBtn" onclick="setMagicMode('lasso')">Laço magnético</button>
            <button class="toggle-btn" onclick="applyMagicLasso()">Aplicar laço</button>
            <button class="toggle-btn" onclick="clearMagicLasso()">Limpar laço</button>
            <label class="magic-check"><input id="magicMagnetic" type="checkbox" checked> Magnético</label>
            <label>Tamanho <input id="magicBrushSize" type="range" min="8" max="90" value="32"></label>
            <label>Zoom <input id="magicZoom" type="range" min="60" max="240" value="100" oninput="setMagicZoom(this.value)"></label>
            <button class="primary-btn" onclick="applyMagicEraser()"><i class='bx bx-check'></i> Aplicar retoque</button>
          </div>
        </div>
        <div class="magic-canvas-wrap">
          <canvas id="magicCanvas"></canvas>
        </div>
      </div>
    </div>
    <div class="pdf-crop-modal" id="pdfCropModal" aria-hidden="true">
      <div class="pdf-crop-card">
        <button class="modal-close" onclick="closePdfCropModal()"><i class='bx bx-x'></i></button>
        <div class="pdf-crop-head"><div><span class="preview-kicker">Recorte PDF</span><h3>Ajustar área visível</h3><p>Arraste os vértices ou as arestas do retângulo para definir o corte. Use o botão de visualização para alternar entre o documento completo e a área recortada.</p></div><div class="magic-controls"><button class="ghost-btn" type="button" onclick="toggleCropOutsideView()"><i class='bx bx-show'></i> Exibir/ocultar corte</button><button class="ghost-btn" type="button" onclick="resetPdfCropEditor()"><i class='bx bx-reset'></i> Resetar</button><button class="primary-btn" type="button" onclick="applyPdfCropEditor()"><i class='bx bx-check'></i> Aplicar recorte</button></div></div>
        <div class="pdf-crop-stage" id="pdfCropStage"><canvas id="pdfCropCanvas"></canvas><div class="crop-rect" id="cropRect"><span class="crop-handle tl"></span><span class="crop-handle tm"></span><span class="crop-handle tr"></span><span class="crop-handle mr"></span><span class="crop-handle br"></span><span class="crop-handle bm"></span><span class="crop-handle bl"></span><span class="crop-handle ml"></span></div></div>
      </div>
    </div>
    <div class="image-crop-modal" id="imageCropModal" aria-hidden="true">
      <div class="image-crop-card">
        <button class="modal-close" onclick="closeImageCropEditor()"><i class='bx bx-x'></i></button>
        <div class="pdf-crop-head"><div><span class="preview-kicker">Cortar / redimensionar imagem</span><h3>Ajustar área da imagem</h3><p>Arraste os vértices ou as arestas para escolher a área que será usada no arquivo final.</p></div><div class="magic-controls"><button class="ghost-btn" type="button" onclick="toggleImageCropOutsideView()"><i class='bx bx-show'></i> Exibir/ocultar corte</button><button class="ghost-btn" type="button" onclick="resetImageCropEditor()"><i class='bx bx-reset'></i> Resetar</button><button class="primary-btn" type="button" onclick="applyImageCropEditor()"><i class='bx bx-check'></i> Aplicar corte</button></div></div>
        <div class="image-crop-stage" id="imageCropStage"><canvas id="imageCropCanvas"></canvas><div class="crop-rect" id="imageCropRect"><span class="crop-handle tl"></span><span class="crop-handle tm"></span><span class="crop-handle tr"></span><span class="crop-handle mr"></span><span class="crop-handle br"></span><span class="crop-handle bm"></span><span class="crop-handle bl"></span><span class="crop-handle ml"></span></div></div>
      </div>
    </div>
    <div class="processing-overlay" id="processingOverlay" aria-hidden="true">
      <div class="processing-card">
        <div class="orbit-spinner"></div>
        <strong id="processingTitle">Processando...</strong>
        <p id="processingMessage">Aguarde enquanto a prévia é carregada.</p>
        <div class="processing-long" id="processingLong">
          <span>Está demorando mais que o esperado. Deseja continuar aguardando?</span>
          <div><button type="button" class="ghost-btn" onclick="keepWaitingProcessing()">Esperar</button><button type="button" class="primary-btn" onclick="cancelProcessing()">Cancelar</button></div>
        </div>
      </div>
    </div>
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
  setupFileListDnD();
}



function showInlinePreviewSpinner(message = 'Gerando prévias...') {
  const box = document.getElementById('previewBox');
  if (box && !previewItems.length) {
    box.innerHTML = `<div class="inline-preview-loading"><div class="loading-spinner small"></div><strong>${escapeHtml(message)}</strong><span>As prévias aparecerão progressivamente, sem bloquear a tela.</span></div>`;
  }
  clearTimeout(processingTimer);
  processingCancelled = false;
}
function showProcessing(message = 'Gerando prévias...', title = 'Processando') {
  processingCancelled = false;
  const overlay = document.getElementById('processingOverlay');
  const titleEl = document.getElementById('processingTitle');
  const msgEl = document.getElementById('processingMessage');
  const longEl = document.getElementById('processingLong');
  if (!overlay) return;
  if (titleEl) titleEl.textContent = title;
  if (msgEl) msgEl.textContent = message;
  if (longEl) longEl.classList.remove('show');
  overlay.classList.add('show');
  overlay.setAttribute('aria-hidden', 'false');
  clearTimeout(processingTimer);
  processingTimer = setTimeout(() => {
    const longElNow = document.getElementById('processingLong');
    if (longElNow) longElNow.classList.add('show');
  }, 9000);
}
function hideProcessing() {
  clearTimeout(processingTimer);
  processingTimer = null;
  const overlay = document.getElementById('processingOverlay');
  if (!overlay) return;
  overlay.classList.remove('show');
  overlay.setAttribute('aria-hidden', 'true');
}
window.keepWaitingProcessing = () => {
  const longEl = document.getElementById('processingLong');
  if (longEl) longEl.classList.remove('show');
  clearTimeout(processingTimer);
  processingTimer = setTimeout(() => {
    const longElNow = document.getElementById('processingLong');
    if (longElNow) longElNow.classList.add('show');
  }, 12000);
};
window.cancelProcessing = () => {
  processingCancelled = true;
  previewRenderToken++;
  hideProcessing();
  updatePreviewPlaceholder('Processamento cancelado pelo usuário.');
  showStatus('Processamento de prévia cancelado. Você pode tentar novamente quando desejar.');
};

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
    const magicHelp = document.getElementById('magicHelpBox');
    if (magicHelp && !magicHelp.contains(e.target)) magicHelp.classList.remove('open');
    if (e.target?.id === 'pdfPageModal') closePdfPageModal();
    if (e.target?.id === 'magicEraserModal') closeMagicEraser();
    if (e.target?.id === 'pdfCropModal') closePdfCropModal();
    if (e.target?.id === 'imageCropModal') closeImageCropEditor();
  });
  document.addEventListener('click', e => {
    if (e.target?.id === 'magicHelpBtn') {
      e.preventDefault(); e.stopPropagation();
      document.getElementById('magicHelpBox')?.classList.toggle('open');
    }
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
  pdfCustomOrder = [];
  bgProcessed = new Map();
  pdfPageEdits = new Map();
  pdfCustomOrder = [];
  pdfCropRects = new Map();
  imageRotations = new Map();
  imageCropRects = new Map();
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
  if (!tool.multiple) { files = incoming.slice(0, 1); bgProcessed = new Map(); rotateAngles = new Map(); imageRotations = new Map(); imageCropRects = new Map(); }
  else files = [...files, ...incoming];
  files.forEach((_, i) => { if (!rotateAngles.has(i)) rotateAngles.set(i, Number(getValue('degrees') || 0)); if (!imageRotations.has(i)) imageRotations.set(i, 0); });
  currentPreviewPage = 1;
  pdfCustomOrder = [];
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
  const countLabel = document.getElementById('filesCountLabel');
  if (countLabel) countLabel.textContent = `${files.length} arquivo(s)`;
  if (!files.length) {
    list.innerHTML = '';
    syncToolStage();
    return;
  }
  list.innerHTML = files.map((file, index) => {
    const preview = tool.fileKind === 'image' ? previews.get(file.name + file.size) : null;
    return `
      <div class="file-row" draggable="true" data-file-index="${index}">
        <div class="file-meta">
          <span class="drag-badge" title="Arraste para reordenar"><i class='bx bx-grid-vertical'></i></span>
          ${preview ? `<img class="file-thumb" src="${preview}" alt="Prévia">` : `<i class='bx ${tool.fileKind === 'pdf' ? 'bxs-file-pdf' : 'bxs-image'}'></i>`}
          <div><span>${escapeHtml(file.name)}</span><small>${formatBytes(file.size)}</small></div>
        </div>
        <div class="file-actions">
          ${toolKey === 'rotate' ? `<div class="mini-toggle-row"><button class="mini-toggle ${rotateAngles.get(index)===0?'active':''}" onclick="setRotateAngle(${index},0)">0°</button><button class="mini-toggle ${rotateAngles.get(index)===90?'active':''}" onclick="setRotateAngle(${index},90)">Direita</button><button class="mini-toggle ${rotateAngles.get(index)===180?'active':''}" onclick="setRotateAngle(${index},180)">180°</button><button class="mini-toggle ${rotateAngles.get(index)===270?'active':''}" onclick="setRotateAngle(${index},270)">Esquerda</button></div>` : ''}
          ${tool.fileKind === 'image' ? `<div class="mini-toggle-row"><button class="mini-toggle action" onclick="applySingleFile(${index})">Aplicar</button><button class="mini-toggle" onclick="undoSingleFile(${index})">Desfazer</button></div>` : ''}
          <button class="icon-btn" title="Remover" onclick="removeFile(${index})"><i class='bx bx-x'></i></button>
        </div>
      </div>`;
  }).join('');
  setupFileListDnD();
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

function actionIconButton(icon, title, onClick, extraClass = '') {
  return `<button type="button" class="preview-action-btn icon-only ${extraClass}" title="${title}" aria-label="${title}" onclick="${onClick}"><i class='bx ${icon}'></i></button>`;
}


function getPreviewActions(index, kind='generic') {
  const download = actionIconButton('bx-download', 'Baixar', `downloadPreviewAt(${index})`, 'download');
  const redo = actionIconButton('bx-refresh', 'Refazer', `refazerPreviewAt(${index})`);
  const clear = actionIconButton('bx-trash', 'Limpar', `limparPreviewAt(${index})`, 'danger');
  return `${download}${redo}${clear}`;
}

function makePreviewCard(label, contentNode, meta = '', actionsHtml = '', modalPage = null, extraClass = '') {
  const card = document.createElement('article');
  card.className = `preview-card ${extraClass}`.trim();
  card.draggable = true;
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
  bindPreviewCardDrag(card);
  return card;
}

function setPreviewGrid(cards, extraMessage = '', resetPage = false) {
  clearDynamicPreview();
  previewItems = cards || [];
  if (!previewItems.length) previewPageSize = DEFAULT_PREVIEW_PAGE_SIZE;
  previewPageSize = Math.min(Math.max(1, previewPageSize || DEFAULT_PREVIEW_PAGE_SIZE), Math.max(DEFAULT_PREVIEW_PAGE_SIZE, previewItems.length || DEFAULT_PREVIEW_PAGE_SIZE));
  if (resetPage) currentPreviewPage = 1;
  const totalPages = Math.max(1, Math.ceil(previewItems.length / previewPageSize));
  if (currentPreviewPage > totalPages) currentPreviewPage = totalPages;
  renderCurrentPreviewPage(extraMessage);
}

function renderCurrentPreviewPage(extraMessage = '') {
  const box = document.getElementById('previewBox');
  if (!box) return;
  box.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'preview-grid';
  const start = (currentPreviewPage - 1) * previewPageSize;
  const visible = previewItems.slice(start, start + previewPageSize);
  visible.forEach(card => grid.appendChild(card));
  box.appendChild(grid);

  const totalPages = Math.max(1, Math.ceil(previewItems.length / previewPageSize));
  if (previewItems.length > DEFAULT_PREVIEW_PAGE_SIZE) {
    const pager = document.createElement('div');
    pager.className = 'preview-pagination';
    const maxItems = Math.max(DEFAULT_PREVIEW_PAGE_SIZE, previewItems.length);
    const selectOptions = buildPreviewSizeOptions(maxItems).map(n => `<option value="${n}" ${n === previewPageSize ? 'selected' : ''}>${n}</option>`).join('');
    pager.innerHTML = `
      <button type="button" ${currentPreviewPage <= 1 ? 'disabled' : ''} onclick="changePreviewPage(${currentPreviewPage - 1})"><i class='bx bx-chevron-left'></i></button>
      <span>Página ${currentPreviewPage} de ${totalPages} • ${previewItems.length} itens</span>
      <label class="preview-size-control">Mostrar <select onchange="setPreviewPageSize(this.value)">${selectOptions}</select></label>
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

function buildPreviewSizeOptions(maxItems) {
  const values = [4, 8, 12, 16, 24, 32, maxItems].filter(n => n <= maxItems);
  return [...new Set(values)].sort((a,b) => a-b);
}

window.setPreviewPageSize = (value) => {
  const max = Math.max(DEFAULT_PREVIEW_PAGE_SIZE, previewItems.length || DEFAULT_PREVIEW_PAGE_SIZE);
  previewPageSize = Math.min(Math.max(1, Number(value) || DEFAULT_PREVIEW_PAGE_SIZE), max);
  currentPreviewPage = 1;
  renderCurrentPreviewPage();
};

window.changePreviewPage = (page) => {
  const totalPages = Math.max(1, Math.ceil(previewItems.length / previewPageSize));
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
  const extraBase = 'Renderizando prévias progressivamente. Você já pode usar as páginas que aparecerem.';
  setPreviewGrid([], 'Preparando leitura do PDF...', true);
  await new Promise(resolve => setTimeout(resolve, 0));

  for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
    if (processingCancelled) break;
    const file = files[fileIndex];
    const data = new Uint8Array(await file.arrayBuffer());
    const pdf = await pdfjsLib.getDocument({ data }).promise;
    const totalPages = pdf.numPages;

    for (let pageNo = 1; pageNo <= totalPages; pageNo++) {
      if (processingCancelled || !files[fileIndex]) break;
      const pageIndex = pageNo - 1;
      const edit = getPageEdit(fileIndex, pageIndex);
      const include = shouldIncludePdfPage(fileIndex, pageIndex, totalPages);
      const page = await pdf.getPage(pageNo);
      const baseViewport = page.getViewport({ scale: 1, rotation: effectiveRotateAngle(fileIndex, pageIndex) });
      const scale = Math.min(1.1, Math.max(0.55, 320 / baseViewport.width));
      const viewport = page.getViewport({ scale, rotation: effectiveRotateAngle(fileIndex, pageIndex) });
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { alpha: false });
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      await page.render({ canvasContext: ctx, viewport }).promise;
      if (toolKey === 'watermark') drawWatermarkOnCanvas(canvas);
      if (toolKey === 'cropPdf') drawCropGuideOnCanvas(canvas, fileIndex, pageIndex);
      const actions = getPdfPageActions(fileIndex, pageIndex, include, totalPages);
      const stateMeta = `${pageNo}/${totalPages}${!include ? ' • oculta/fora da seleção' : ''}${effectiveRotateAngle(fileIndex, pageIndex) ? ` • ${effectiveRotateAngle(fileIndex, pageIndex)}°` : ''}`;
      const card = makePreviewCard(`${file.name} • Página ${pageNo}`, canvas, stateMeta, actions, { fileIndex, pageNo, title: file.name }, !include ? 'is-hidden' : '');
      card.dataset.kind = 'pdf-page';
      card.dataset.fileIndex = fileIndex;
      card.dataset.pageIndex = pageIndex;
      card.dataset.pageNo = pageNo;
      cards.push(card);
      setPreviewGrid(cards, `${extraBase} ${cards.length} miniatura(s) carregada(s).`, pageNo === 1 && fileIndex === 0);
      await new Promise(resolve => setTimeout(resolve, 0));
    }
  }

  if (!cards.length && !processingCancelled) updatePreviewPlaceholder('Nenhuma prévia foi gerada para este PDF.');
  else if (!processingCancelled) setPreviewGrid(cards, '', false);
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
  const download = actionIconButton('bx-download', 'Baixar página', `downloadPdfPage(${fileIndex},${pageIndex})`, 'download');
  const rotate = actionIconButton('bx-rotate-right', 'Girar página', `rotatePdfPage(${fileIndex},${pageIndex},90)`);
  const visibility = actionIconButton(include ? 'bx-hide' : 'bx-show', include ? 'Ocultar página' : 'Exibir página', `togglePdfPageVisibility(${fileIndex},${pageIndex})`, include ? '' : 'warning');
  const crop = toolKey === 'cropPdf' ? actionIconButton('bx-crop', 'Recortar página', `openPdfCropEditor(${fileIndex},${pageIndex})`) : '';
  const clear = actionIconButton('bx-trash', 'Limpar ajustes', `clearPdfPageEdits(${fileIndex},${pageIndex})`, 'danger');
  return `${download}${rotate}${visibility}${crop}${clear}`;
}

async function renderSinglePdfPreviewCanvas(fileIndex, pageIndex) {
  const file = files[fileIndex];
  if (!file || !window.pdfjsLib) return null;
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data }).promise;
  const page = await pdf.getPage(pageIndex + 1);
  const baseViewport = page.getViewport({ scale: 1, rotation: effectiveRotateAngle(fileIndex, pageIndex) });
  const scale = Math.min(1.1, Math.max(0.55, 320 / baseViewport.width));
  const viewport = page.getViewport({ scale, rotation: effectiveRotateAngle(fileIndex, pageIndex) });
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);
  await page.render({ canvasContext: ctx, viewport }).promise;
  if (toolKey === 'watermark') drawWatermarkOnCanvas(canvas);
  if (toolKey === 'cropPdf') drawCropGuideOnCanvas(canvas, fileIndex, pageIndex);
  return { canvas, totalPages: pdf.numPages, fileName: file.name };
}

async function updateSinglePdfPreviewCard(fileIndex, pageIndex) {
  const card = previewItems.find(item => Number(item.dataset.fileIndex) === Number(fileIndex) && Number(item.dataset.pageIndex) === Number(pageIndex));
  if (!card) return requestPreviewUpdate(true);
  card.classList.add('updating-card');
  try {
    const rendered = await renderSinglePdfPreviewCanvas(fileIndex, pageIndex);
    if (!rendered) return;
    const include = shouldIncludePdfPage(fileIndex, pageIndex, rendered.totalPages);
    const edit = getPageEdit(fileIndex, pageIndex);
    const pageNo = pageIndex + 1;
    const stateMeta = `${pageNo}/${rendered.totalPages}${!include ? ' • oculta/fora da seleção' : ''}${effectiveRotateAngle(fileIndex, pageIndex) ? ` • ${effectiveRotateAngle(fileIndex, pageIndex)}°` : ''}`;
    card.classList.toggle('is-hidden', !include);
    const title = card.querySelector('.preview-card-title');
    if (title) title.innerHTML = `<strong>${escapeHtml(rendered.fileName)} • Página ${pageNo}</strong><small>${escapeHtml(stateMeta)}</small>`;
    const actions = card.querySelector('.preview-card-actions');
    if (actions) actions.innerHTML = getPdfPageActions(fileIndex, pageIndex, include, rendered.totalPages);
    const body = card.querySelector('.preview-card-body');
    if (body) {
      body.innerHTML = '';
      body.appendChild(rendered.canvas);
      body.classList.add('clickable-preview');
      body.onclick = (ev) => { if (ev.target.closest('button')) return; openPdfPageModal({ fileIndex, pageNo, title: rendered.fileName }); };
    }
  } catch (error) {
    console.error(error);
    showStatus(`<b>Não foi possível atualizar somente esta página.</b><br>${error.message || error}`);
  } finally {
    card.classList.remove('updating-card');
  }
}


function drawWatermarkOnCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const text = getValue('watermarkText') || 'CONFIDENCIAL';
  const opacity = Number(getValue('opacity') || 0.28);
  const fontSize = Number(getValue('fontSize') || 46);
  const useCustom = !!getValue('enableWatermarkColor');
  const color = useCustom ? (getValue('watermarkColor') || '#f02484') : '#f02484';
  const pos = getValue('position') || 'center';
  const margin = Math.max(24, canvas.width * 0.045);
  const metricsWidth = String(text).length * fontSize * 0.55;
  const map = {
    center: [canvas.width / 2, canvas.height / 2, 'center'],
    'top-left': [margin, margin + fontSize, 'left'],
    'top-center': [canvas.width / 2, margin + fontSize, 'center'],
    'top-right': [canvas.width - margin, margin + fontSize, 'right'],
    'bottom-left': [margin, canvas.height - margin, 'left'],
    'bottom-center': [canvas.width / 2, canvas.height - margin, 'center'],
    'bottom-right': [canvas.width - margin, canvas.height - margin, 'right']
  };
  const [x, y, align] = map[pos] || map.center;
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  ctx.font = `700 ${fontSize}px Segoe UI`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  if (pos === 'center') {
    ctx.translate(x, y);
    ctx.rotate(-28 * Math.PI / 180);
    ctx.fillText(text, 0, 0);
  } else {
    ctx.fillText(text, x, y);
  }
  ctx.restore();
}

window.rotatePdfPage = async (fileIndex, pageIndex, delta = 90) => {
  const current = getPageEdit(fileIndex, pageIndex).rotation || 0;
  setPageEdit(fileIndex, pageIndex, { rotation: (current + delta) % 360 });
  await updateSinglePdfPreviewCard(fileIndex, pageIndex);
};
window.togglePdfPageVisibility = async (fileIndex, pageIndex) => {
  const current = getPageEdit(fileIndex, pageIndex).hidden || false;
  setPageEdit(fileIndex, pageIndex, { hidden: !current });
  await updateSinglePdfPreviewCard(fileIndex, pageIndex);
};
window.clearPdfPageEdits = async (fileIndex, pageIndex) => {
  pdfPageEdits.delete(pageEditKey(fileIndex, pageIndex));
  await updateSinglePdfPreviewCard(fileIndex, pageIndex);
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
    const token = ++previewRenderToken;
    showInlinePreviewSpinner('Carregando e renderizando prévias...');
    try {
      if (processingCancelled || token !== previewRenderToken) return;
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
    } finally {
      if (!processingCancelled) hideProcessing();
    }
  }, immediate ? 20 : 80);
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
  pdfCustomOrder = [];
  pdfCropRects = new Map();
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
  const wrap = document.getElementById('statusWrap');
  if (wrap) wrap.open = true;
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
      actions = `${actionIconButton('bx-download', 'Baixar', `downloadBackgroundAt(${i})`, 'download')}${actionIconButton('bx-eraser', 'Remover fundo', `processBackgroundAt(${i})`, 'apply')}${actionIconButton('bx-undo', 'Desfazer fundo', `undoBackgroundAt(${i})`)}${actionIconButton('bx-search-alt', 'Zoom', `openImageZoom(${i})`)}${actionIconButton('bx-rotate-right', 'Girar', `rotateImageAt(${i})`)}${actionIconButton('bx-brush', 'Borracha mágica / laço', `openMagicEraser(${i})`)}${actionIconButton('bx-trash', 'Limpar', `clearBackgroundAt(${i})`, 'danger')}`;
    } else {
      const src = previews.get(file.name + file.size);
      const img = document.createElement('img');
      img.src = src;
      img.alt = file.name;
      if (imageRotations.get(i)) img.style.transform = `rotate(${imageRotations.get(i)}deg)`;
      node = img;
      label = file.name;
      meta = 'Imagem original';
      actions = `${actionIconButton('bx-download', 'Baixar original', `downloadOriginalImageAt(${i})`, 'download')}${actionIconButton('bx-eraser', 'Remover fundo', `processBackgroundAt(${i})`, 'apply')}${actionIconButton('bx-undo', 'Desfazer fundo', `undoBackgroundAt(${i})`)}${actionIconButton('bx-search-alt', 'Zoom', `openImageZoom(${i})`)}${actionIconButton('bx-rotate-right', 'Girar', `rotateImageAt(${i})`)}${actionIconButton('bx-brush', 'Borracha mágica / laço', `openMagicEraser(${i})`)}${actionIconButton('bx-trash', 'Limpar arquivo', `removeFile(${i})`, 'danger')}`;
    }
    const card = makePreviewCard(label, node, meta, actions); card.dataset.kind='file'; card.dataset.fileIndex=i; cards.push(card);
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

window.downloadBackgroundAt = async (index) => {
  const result = await buildEditedImageBlob(index);
  if (result?.blob) downloadBlob(result.blob, result.name, result.type || 'image/png');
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
      { const card = makePreviewCard(`${file.name} • ICO`, applyImageRotation(canvas, i), `${size}×${size}${imageRotations.get(i) ? ` • ${imageRotations.get(i)}°` : ''}`, getImagePreviewActions(i)); card.dataset.kind='file'; card.dataset.fileIndex=i; cards.push(card); } 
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
    { const card = makePreviewCard(`${file.name} • ${extFromMime(format).toUpperCase()}`, image, `${formatBytes(blob.size)}${imageRotations.get(i) ? ` • ${imageRotations.get(i)}°` : ''}`, getImagePreviewActions(i)); card.dataset.kind='file'; card.dataset.fileIndex=i; cards.push(card); }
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
    { const card = makePreviewCard(`${file.name} • redimensionada`, applyImageRotation(canvas, i), `${width}×${height}${imageRotations.get(i) ? ` • ${imageRotations.get(i)}°` : ''}`, getImagePreviewActions(i)); card.dataset.kind='file'; card.dataset.fileIndex=i; cards.push(card); }
  }
  setPreviewGrid(cards, '', true);
}


function applyImageCropRect(canvas, index) {
  const crop = imageCropRects.get(index);
  if (!crop) return canvas;
  const sx = Math.max(0, crop.x * canvas.width);
  const sy = Math.max(0, crop.y * canvas.height);
  const sw = Math.max(1, crop.w * canvas.width);
  const sh = Math.max(1, crop.h * canvas.height);
  const out = document.createElement('canvas');
  out.width = Math.round(sw);
  out.height = Math.round(sh);
  out.getContext('2d').drawImage(canvas, sx, sy, sw, sh, 0, 0, out.width, out.height);
  return out;
}
function drawImageCropGuide(canvas, index) {
  const crop = imageCropRects.get(index);
  if (!crop) return canvas;
  const out = document.createElement('canvas');
  out.width = canvas.width; out.height = canvas.height;
  const ctx = out.getContext('2d');
  ctx.drawImage(canvas, 0, 0);
  const x = crop.x * out.width, y = crop.y * out.height, w = crop.w * out.width, h = crop.h * out.height;
  ctx.save();
  ctx.fillStyle = 'rgba(15,23,42,.28)';
  ctx.fillRect(0, 0, out.width, out.height);
  ctx.clearRect(x, y, w, h);
  ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2; ctx.setLineDash([8,6]); ctx.strokeRect(x, y, w, h);
  ctx.restore();
  return out;
}

async function renderImageCompressPreview() {
  const format = getValue('compressFormat') || 'image/jpeg';
  const quality = Number(getValue('compressQuality') || 0.78);
  const cards = [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    try {
      const img = await loadImage(file);
      const fill = format === 'image/jpeg' ? '#ffffff' : null;
      const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, fill);
      const croppedCanvas = applyImageCropRect(canvas, i);
      const rotatedCanvas = applyImageRotation(croppedCanvas, i);
      const blob = await blobFromCanvas(rotatedCanvas, format, quality);
      const previewCanvas = rotatedCanvas.cloneNode(false);
      previewCanvas.width = rotatedCanvas.width;
      previewCanvas.height = rotatedCanvas.height;
      previewCanvas.getContext('2d').drawImage(rotatedCanvas, 0, 0);
      const reduction = file.size ? (((file.size - blob.size) / file.size) * 100).toFixed(1) : '0.0';
      { const card = makePreviewCard(`${file.name} • comprimida`, previewCanvas, `${formatBytes(blob.size)} • ${reduction}%${imageRotations.get(i) ? ` • ${imageRotations.get(i)}°` : ''}`, getImagePreviewActions(i)); card.dataset.kind='file'; card.dataset.fileIndex=i; cards.push(card); }
    } catch (error) {
      const fallback = document.createElement('div');
      fallback.className = 'preview-error';
      fallback.textContent = 'Não foi possível gerar a prévia desta imagem.';
      { const card = makePreviewCard(file.name, fallback, 'Erro na prévia', getImagePreviewActions(i)); card.dataset.kind='file'; card.dataset.fileIndex=i; cards.push(card); }
    }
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

async function buildEditedImageBlob(index) {
  const file = files[index];
  if (!file) return null;
  if (toolKey === 'imageBgRemove') {
    const processed = bgProcessed.get(index);
    if (processed?.blob && !(imageRotations.get(index))) return { blob: processed.blob, name: processed.name || `${safeBaseName(file.name)}-sem-fundo.png`, type: 'image/png' };
    const img = await loadImage(file);
    let canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, null);
    if (processed?.blob) {
      const processedImg = await loadImage(new File([processed.blob], processed.name || 'sem-fundo.png', { type: 'image/png' }));
      canvas = drawToCanvas(processedImg, processedImg.naturalWidth, processedImg.naturalHeight, null);
    } else {
      removeBackgroundSmart(canvas);
    }
    canvas = applyImageRotation(canvas, index);
    const blob = await blobFromCanvas(canvas, 'image/png');
    return { blob, name: `${safeBaseName(file.name)}-sem-fundo-editado.png`, type: 'image/png' };
  }

  const img = await loadImage(file);
  let outputType = file.type && file.type.startsWith('image/') ? file.type : 'image/png';
  let quality = 0.92;
  let canvas;

  if (toolKey === 'imageResize') {
    const [wRaw, hRaw] = (getValue('resizePreset') || '1024x1024').split('x');
    const width = Number(wRaw), height = Number(hRaw);
    outputType = originalOrChosenFormat(file, getValue('resizeFormat'));
    quality = Number(getValue('resizeQuality') || 0.92);
    const fill = outputType === 'image/jpeg' ? '#ffffff' : null;
    canvas = drawToCanvas(img, width, height, fill, true);
  } else if (toolKey === 'imageCompress') {
    outputType = getValue('compressFormat') || 'image/jpeg';
    quality = Number(getValue('compressQuality') || 0.78);
    const fill = outputType === 'image/jpeg' ? '#ffffff' : null;
    canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, fill);
  } else if (toolKey === 'imageConvert') {
    outputType = getValue('outputFormat') || 'image/png';
    quality = Number(getValue('quality') || 0.92);
    if (outputType === 'image/x-icon') {
      const size = Number(getValue('icoSize') || 256);
      canvas = drawToCanvas(img, size, size, null, true);
      canvas = applyImageCropRect(canvas, index);
      canvas = applyImageRotation(canvas, index);
      return { blob: await createIcoBlobFromCanvas(canvas), name: `${safeBaseName(file.name)}.ico`, type: 'image/x-icon' };
    }
    const fill = outputType === 'image/jpeg' ? '#ffffff' : null;
    canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, fill);
  } else {
    const fill = outputType === 'image/jpeg' ? '#ffffff' : null;
    canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, fill);
  }

  canvas = applyImageCropRect(canvas, index);
  canvas = applyImageRotation(canvas, index);
  const blob = await blobFromCanvas(canvas, outputType === 'image/x-icon' ? 'image/png' : outputType, quality);
  return { blob, name: `${safeBaseName(file.name)}-editado.${extFromMime(outputType)}`, type: outputType };
}

function getImagePreviewActions(index) {
  const download = actionIconButton('bx-download', 'Baixar', `downloadPreviewAt(${index})`, 'download');
  const zoom = actionIconButton('bx-search-alt', 'Zoom', `openImageZoom(${index})`);
  const rotate = actionIconButton('bx-rotate-right', 'Girar', `rotateImageAt(${index})`);
  const crop = toolKey === 'imageCompress' ? actionIconButton('bx-crop', 'Cortar', `openImageCropEditor(${index})`) : '';
  const apply = actionIconButton('bx-check', 'Aplicar', `applySingleFile(${index})`, 'apply');
  const undo = actionIconButton('bx-undo', 'Desfazer', `undoSingleFile(${index})`);
  const redo = actionIconButton('bx-refresh', 'Refazer', `refazerPreviewAt(${index})`);
  const clear = actionIconButton('bx-trash', 'Limpar', `limparPreviewAt(${index})`, 'danger');
  return `${download}${zoom}${rotate}${crop}${apply}${undo}${redo}${clear}`;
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
    const { PDFDocument, StandardFonts, degrees } = PDFLib;
    const src = await PDFDocument.load(await file.arrayBuffer());
    const out = await PDFDocument.create();
    const [page] = await out.copyPages(src, [pageIndex]);
    page.setRotation(degrees(effectiveRotateAngle(fileIndex, pageIndex)));

    const crop = pdfCropRects.get(pageEditKey(fileIndex, pageIndex));
    if (crop) {
      const { width, height } = page.getSize();
      const cropLeft = crop.x * width;
      const cropBottom = (1 - (crop.y + crop.h)) * height;
      const cropW = Math.max(40, crop.w * width);
      const cropH = Math.max(40, crop.h * height);
      page.setCropBox(cropLeft, cropBottom, cropW, cropH);
    }

    if (toolKey === 'watermark') {
      const font = await out.embedFont(StandardFonts.HelveticaBold);
      const text = getValue('watermarkText') || 'CONFIDENCIAL';
      const opacity = Number(getValue('opacity') || 0.28);
      const fontSize = Number(getValue('fontSize') || 46);
      const pos = getValue('position') || 'center';
      const [x, y] = watermarkPosition(page, text, fontSize, pos);
      page.drawText(text, { x, y, size: fontSize, font, color: hexToPdfRgb(getValue('enableWatermarkColor') ? getValue('watermarkColor') : '#f02484'), opacity, rotate: pos === 'center' ? degrees(-28) : degrees(0) });
    }

    if (toolKey === 'pageNumbers') {
      const font = await out.embedFont(StandardFonts.HelveticaBold);
      const size = Number(getValue('pageNumberSize') || 12);
      const start = Number(getValue('pageNumberStart') || 1);
      const pos = getValue('pageNumberPosition') || 'bottom-center';
      const label = String(start + pageIndex);
      const [x, y] = drawTextPosition(page, label, size, pos, 28);
      page.drawText(label, { x, y, size, font, color: hexToPdfRgb(getValue('pageNumberColor') || '#b565a7'), opacity: 0.9 });
    }

    out.addPage(page);
    const blob = new Blob([await out.save()], { type: 'application/pdf' });
    downloadBlob(blob, `${safeBaseName(file.name)}-pagina-${String(pageIndex + 1).padStart(2, '0')}-editada.pdf`, 'application/pdf');
  } catch (error) {
    console.error(error);
    showStatus(`<b>Não foi possível baixar a página editada.</b><br>${error.message || error}`);
  }
};

window.openPdfPageModal = async ({blob, pageNo, pageIndex, title, fileIndex}) => {
  if (!pageNo && pageIndex != null) pageNo = Number(pageIndex) + 1;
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
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closePdfPageModal(); closeToolControls(); } });


window.openToolControls = () => {
  const panel = document.getElementById('toolControlsPanel');
  const backdrop = document.getElementById('toolControlsBackdrop');
  if (panel) { panel.classList.add('show'); panel.setAttribute('aria-hidden','false'); }
  if (backdrop) backdrop.classList.add('show');
};
window.closeToolControls = () => {
  const panel = document.getElementById('toolControlsPanel');
  const backdrop = document.getElementById('toolControlsBackdrop');
  if (panel) { panel.classList.remove('show'); panel.setAttribute('aria-hidden','true'); }
  if (backdrop) backdrop.classList.remove('show');
};

window.downloadPreviewAt = async (index) => {
  try {
    if (tool.fileKind === 'image' && files[index]) {
      const result = await buildEditedImageBlob(index);
      if (result?.blob) return downloadBlob(result.blob, result.name, result.type);
    }
    if (tool.fileKind === 'pdf') {
      const file = files[index] || files[0];
      if (file) downloadBlob(file, file.name, 'application/pdf');
    }
  } catch (error) {
    console.error(error);
    showStatus(`<b>Não foi possível baixar a prévia editada.</b><br>${error.message || error}`);
  }
};
window.refazerPreviewAt = (index) => { requestPreviewUpdate(true); };
window.limparPreviewAt = (index) => { removeFile(index); };
window.clearBackgroundAt = (index) => { const item=bgProcessed.get(index); if(item?.url) URL.revokeObjectURL(item.url); bgProcessed.delete(index); renderBackgroundPreview(false); };
window.downloadOriginalImageAt = (index) => { const file=files[index]; if(file) downloadBlob(file, file.name, file.type || 'image/png'); };


function bindPreviewCardDrag(card) {
  if (!card || card.dataset.dragBound === 'true') return;
  card.dataset.dragBound = 'true';
  card.addEventListener('dragstart', () => { dragPreviewIndex = Array.from(card.parentNode?.children || []).indexOf(card); card.classList.add('dragging'); });
  card.addEventListener('dragend', () => { card.classList.remove('dragging'); dragPreviewIndex = null; syncPreviewOrderState(); });
  card.addEventListener('dragover', (e) => { e.preventDefault(); card.classList.add('drag-over'); });
  card.addEventListener('dragleave', () => card.classList.remove('drag-over'));
  card.addEventListener('drop', (e) => {
    e.preventDefault();
    card.classList.remove('drag-over');
    const targetIndex = previewItems.indexOf(card);
    if (dragPreviewIndex == null || targetIndex < 0 || dragPreviewIndex === targetIndex) return;
    const [moved] = previewItems.splice(dragPreviewIndex, 1);
    previewItems.splice(targetIndex, 0, moved);
    renderCurrentPreviewPage();
    syncPreviewOrderState();
  });
}
function setupFileListDnD() {
  document.querySelectorAll('.file-row[draggable="true"]').forEach(row => {
    row.addEventListener('dragstart', () => { dragFileIndex = Number(row.dataset.fileIndex); row.classList.add('dragging'); });
    row.addEventListener('dragend', () => { row.classList.remove('dragging'); dragFileIndex = null; });
    row.addEventListener('dragover', (e) => { e.preventDefault(); row.classList.add('drag-over'); });
    row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
    row.addEventListener('drop', (e) => {
      e.preventDefault();
      row.classList.remove('drag-over');
      const target = Number(row.dataset.fileIndex);
      if (dragFileIndex == null || target === dragFileIndex) return;
      const [moved] = files.splice(dragFileIndex, 1);
      files.splice(target, 0, moved);
      updateFileList();
      requestPreviewUpdate(true);
    });
  });
}
function syncPreviewOrderState() {
  if (!previewItems?.length) return;
  if (tool.fileKind === 'pdf' && ['merge','organize'].includes(toolKey)) {
    pdfCustomOrder = previewItems.filter(card => card.dataset.kind === 'pdf-page').map(card => ({ fileIndex: Number(card.dataset.fileIndex), pageIndex: Number(card.dataset.pageIndex) }));
  }
  if (tool.fileKind === 'image') {
    const order = previewItems.filter(card => card.dataset.kind === 'file').map(card => Number(card.dataset.fileIndex));
    if (order.length === files.length) {
      files = order.map(i => files[i]).filter(Boolean);
      updateFileList();
    }
  }
}
window.refreshPreviewNow = () => requestPreviewUpdate(true);
window.applyBatchAction = async () => {
  if (!files.length) return;
  if (toolKey === 'imageBgRemove') { for (let i=0;i<files.length;i++) await processBackgroundAt(i); return; }
  return processFiles();
};
window.clearBatchAction = () => clearFiles();
window.downloadBatchAction = () => processFiles();
function drawCropGuideOnCanvas(canvas, fileIndex, pageIndex) {
  const crop = pdfCropRects.get(pageEditKey(fileIndex, pageIndex));
  if (!crop) return;
  const sx = Math.max(0, crop.x * canvas.width);
  const sy = Math.max(0, crop.y * canvas.height);
  const sw = Math.max(1, crop.w * canvas.width);
  const sh = Math.max(1, crop.h * canvas.height);
  const temp = document.createElement('canvas');
  temp.width = Math.round(sw);
  temp.height = Math.round(sh);
  temp.getContext('2d').drawImage(canvas, sx, sy, sw, sh, 0, 0, temp.width, temp.height);
  canvas.width = temp.width;
  canvas.height = temp.height;
  canvas.getContext('2d').drawImage(temp, 0, 0);
}
let cropEditorState = null;
window.openPdfCropEditor = async (fileIndex, pageIndex) => {
  const file = files[fileIndex]; if (!file || !window.pdfjsLib) return;
  const modal = document.getElementById('pdfCropModal');
  const stage = document.getElementById('pdfCropStage');
  const canvas = document.getElementById('pdfCropCanvas');
  const rect = document.getElementById('cropRect');
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjsLib.getDocument({ data }).promise;
  const page = await pdf.getPage(pageIndex + 1);
  const vp = page.getViewport({ scale: 1.4 });
  canvas.width = Math.floor(vp.width); canvas.height = Math.floor(vp.height);
  stage.style.width = canvas.width + 'px'; stage.style.height = canvas.height + 'px';
  await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
  const saved = pdfCropRects.get(pageEditKey(fileIndex,pageIndex)) || { x: .08, y: .08, w: .84, h: .84 };
  cropEditorState = { fileIndex, pageIndex, canvas, rect, stage, selection: { ...saved }, drag: null };
  positionCropRect();
  bindCropRectInteractions();
  modal.classList.add('show'); modal.setAttribute('aria-hidden','false');
};
function positionCropRect() {
  if (!cropEditorState) return;
  const { canvas, rect, selection } = cropEditorState;
  rect.style.left = (selection.x * canvas.width) + 'px';
  rect.style.top = (selection.y * canvas.height) + 'px';
  rect.style.width = (selection.w * canvas.width) + 'px';
  rect.style.height = (selection.h * canvas.height) + 'px';
}
function bindCropRectInteractions() {
  const state = cropEditorState; if (!state || state.bound) return; state.bound = true;
  const { rect, canvas } = state;
  rect.onpointerdown = (ev) => {
    const handle = ev.target.closest('.crop-handle');
    const box = rect.getBoundingClientRect();
    const stage = canvas.getBoundingClientRect();
    state.drag = { type: handle ? handle.classList[1] : 'move', startX: ev.clientX, startY: ev.clientY, left: box.left-stage.left, top: box.top-stage.top, width: box.width, height: box.height };
    rect.setPointerCapture(ev.pointerId);
  };
  rect.onpointermove = (ev) => {
    if (!state.drag) return;
    const dx = ev.clientX - state.drag.startX, dy = ev.clientY - state.drag.startY;
    let { left, top, width, height } = state.drag;
    const minSize = 40;
    const type = state.drag.type;
    if (type === 'move') { left += dx; top += dy; }
    if (type === 'tl') { left += dx; top += dy; width -= dx; height -= dy; }
    if (type === 'tm') { top += dy; height -= dy; }
    if (type === 'tr') { top += dy; width += dx; height -= dy; }
    if (type === 'mr') { width += dx; }
    if (type === 'br') { width += dx; height += dy; }
    if (type === 'bm') { height += dy; }
    if (type === 'bl') { left += dx; width -= dx; height += dy; }
    if (type === 'ml') { left += dx; width -= dx; }
    width = Math.max(minSize,width); height = Math.max(minSize,height);
    left = Math.max(0, Math.min(left, canvas.width - width)); top = Math.max(0, Math.min(top, canvas.height - height));
    rect.style.left = left + 'px'; rect.style.top = top + 'px'; rect.style.width = width + 'px'; rect.style.height = height + 'px';
  };
  rect.onpointerup = () => {
    if (!state.drag) return; state.drag = null;
    const left = parseFloat(rect.style.left)||0, top = parseFloat(rect.style.top)||0, width = parseFloat(rect.style.width)||0, height = parseFloat(rect.style.height)||0;
    state.selection = { x: left/canvas.width, y: top/canvas.height, w: width/canvas.width, h: height/canvas.height };
  };
}
window.resetPdfCropEditor = () => { if (!cropEditorState) return; cropEditorState.selection = { x:.08,y:.08,w:.84,h:.84 }; positionCropRect(); };
window.applyPdfCropEditor = async () => { if (!cropEditorState) return; pdfCropRects.set(pageEditKey(cropEditorState.fileIndex, cropEditorState.pageIndex), cropEditorState.selection); closePdfCropModal(); await requestPreviewUpdate(true); };
window.closePdfCropModal = () => { const m=document.getElementById('pdfCropModal'); if(m){m.classList.remove('show');m.setAttribute('aria-hidden','true');} cropEditorState=null; };

window.toggleCropOutsideView = () => document.getElementById('pdfCropStage')?.classList.toggle('show-original');
let imageCropEditorState = null;
window.openImageCropEditor = async (index) => {
  const file = files[index]; if (!file) return;
  const modal = document.getElementById('imageCropModal'), stage = document.getElementById('imageCropStage'), canvas = document.getElementById('imageCropCanvas'), rect = document.getElementById('imageCropRect');
  const img = await loadImage(file);
  const maxW = Math.min(1100, Math.max(440, window.innerWidth * .76));
  const maxH = Math.min(720, Math.max(340, window.innerHeight * .62));
  const ratio = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
  canvas.width = Math.round(img.naturalWidth * ratio); canvas.height = Math.round(img.naturalHeight * ratio);
  stage.style.width = canvas.width + 'px'; stage.style.height = canvas.height + 'px';
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  const saved = imageCropRects.get(index) || { x: .08, y: .08, w: .84, h: .84 };
  imageCropEditorState = { index, canvas, rect, stage, selection: { ...saved }, drag: null };
  positionImageCropRect(); bindImageCropRectInteractions(); modal.classList.add('show'); modal.setAttribute('aria-hidden','false');
};
function positionImageCropRect() { if (!imageCropEditorState) return; const { canvas, rect, selection } = imageCropEditorState; rect.style.left = (selection.x * canvas.width) + 'px'; rect.style.top = (selection.y * canvas.height) + 'px'; rect.style.width = (selection.w * canvas.width) + 'px'; rect.style.height = (selection.h * canvas.height) + 'px'; }
function bindImageCropRectInteractions() {
  const state = imageCropEditorState; if (!state || state.bound) return; state.bound = true; const { rect, canvas } = state;
  rect.onpointerdown = (ev) => { const handle = ev.target.closest('.crop-handle'); const box = rect.getBoundingClientRect(); const stage = canvas.getBoundingClientRect(); state.drag = { type: handle ? handle.classList[1] : 'move', startX: ev.clientX, startY: ev.clientY, left: box.left-stage.left, top: box.top-stage.top, width: box.width, height: box.height }; rect.setPointerCapture(ev.pointerId); };
  rect.onpointermove = (ev) => { if (!state.drag) return; const dx = ev.clientX-state.drag.startX, dy = ev.clientY-state.drag.startY; let {left,top,width,height}=state.drag; const minSize=40,type=state.drag.type; if(type==='move'){left+=dx;top+=dy;} if(type==='tl'){left+=dx;top+=dy;width-=dx;height-=dy;} if(type==='tm'){top+=dy;height-=dy;} if(type==='tr'){top+=dy;width+=dx;height-=dy;} if(type==='mr'){width+=dx;} if(type==='br'){width+=dx;height+=dy;} if(type==='bm'){height+=dy;} if(type==='bl'){left+=dx;width-=dx;height+=dy;} if(type==='ml'){left+=dx;width-=dx;} width=Math.max(minSize,width); height=Math.max(minSize,height); left=Math.max(0,Math.min(left,canvas.width-width)); top=Math.max(0,Math.min(top,canvas.height-height)); rect.style.left=left+'px'; rect.style.top=top+'px'; rect.style.width=width+'px'; rect.style.height=height+'px'; };
  rect.onpointerup = () => { if(!state.drag) return; state.drag=null; const left=parseFloat(rect.style.left)||0, top=parseFloat(rect.style.top)||0, width=parseFloat(rect.style.width)||0, height=parseFloat(rect.style.height)||0; state.selection={x:left/canvas.width,y:top/canvas.height,w:width/canvas.width,h:height/canvas.height}; };
}
window.resetImageCropEditor = () => { if (!imageCropEditorState) return; imageCropEditorState.selection = { x:.08, y:.08, w:.84, h:.84 }; positionImageCropRect(); };
window.applyImageCropEditor = async () => { if (!imageCropEditorState) return; imageCropRects.set(imageCropEditorState.index, imageCropEditorState.selection); closeImageCropEditor(); await requestPreviewUpdate(true); };
window.closeImageCropEditor = () => { const m=document.getElementById('imageCropModal'); if(m){m.classList.remove('show');m.setAttribute('aria-hidden','true');} imageCropEditorState=null; };
window.toggleImageCropOutsideView = () => document.getElementById('imageCropStage')?.classList.toggle('show-original');



function redrawMagicLassoOverlay() {
  const canvas = magicState.canvas;
  if (!canvas || !magicState.baseImage) return;
  const ctx = canvas.getContext('2d');
  ctx.putImageData(magicState.baseImage, 0, 0);
  const pts = magicState.lassoPoints || [];
  if (pts.length < 2) return;
  ctx.save();
  ctx.strokeStyle = '#22d3ee';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  pts.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
  ctx.stroke();
  ctx.restore();
}
function applyMagicLassoInternal() {
  const pts = magicState.lassoPoints || [];
  const canvas = magicState.canvas;
  if (!canvas || pts.length < 3) return;
  const ctx = canvas.getContext('2d');
  if (magicState.baseImage) ctx.putImageData(magicState.baseImage, 0, 0);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  pts.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
  ctx.closePath();
  ctx.clip();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = 'rgba(0,0,0,1)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
  magicState.baseImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
  magicState.lassoPoints = [];
}
window.applyMagicLasso = () => applyMagicLassoInternal();
window.clearMagicLasso = () => { magicState.lassoPoints = []; redrawMagicLassoOverlay(); };

let magicState = { index: null, mode: 'erase', canvas: null, originalCanvas: null, drawing: false };

async function openMagicEraser(index) {
  const file = files[index];
  if (!file) return;
  const modal = document.getElementById('magicEraserModal');
  const canvas = document.getElementById('magicCanvas');
  if (!modal || !canvas) return;
  let sourceBlob = bgProcessed.get(index)?.blob;
  let img;
  if (sourceBlob) {
    img = await loadImage(new File([sourceBlob], 'processed.png', { type: 'image/png' }));
  } else {
    img = await loadImage(file);
  }
  const maxW = Math.min(1100, Math.max(420, window.innerWidth * 0.78));
  const maxH = Math.min(720, Math.max(360, window.innerHeight * 0.66));
  const ratio = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
  canvas.width = Math.round(img.naturalWidth * ratio);
  canvas.height = Math.round(img.naturalHeight * ratio);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const originalCanvas = document.createElement('canvas');
  originalCanvas.width = canvas.width;
  originalCanvas.height = canvas.height;
  const octx = originalCanvas.getContext('2d');
  const originalImg = await loadImage(file);
  octx.drawImage(originalImg, 0, 0, originalCanvas.width, originalCanvas.height);

  magicState = { index, mode: 'erase', canvas, originalCanvas, drawing: false, lassoPoints: [], baseImage: ctx.getImageData(0, 0, canvas.width, canvas.height) };
  bindMagicCanvas();
  setMagicMode('erase');
  const zoom = document.getElementById('magicZoom');
  if (zoom) zoom.value = 100;
  canvas.style.transform = 'scale(1)';
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
}

function closeMagicEraser() {
  const modal = document.getElementById('magicEraserModal');
  if (modal) {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
  }
}

function setMagicMode(mode) {
  magicState.mode = mode;
  document.getElementById('magicEraseBtn')?.classList.toggle('active', mode === 'erase');
  document.getElementById('magicRestoreBtn')?.classList.toggle('active', mode === 'restore');
  document.getElementById('magicLassoBtn')?.classList.toggle('active', mode === 'lasso');
}

function bindMagicCanvas() {
  const canvas = magicState.canvas;
  if (!canvas || canvas.dataset.bound === 'true') return;
  canvas.dataset.bound = 'true';
  const pointer = (ev) => {
    const rect = canvas.getBoundingClientRect();
    return { x: (ev.clientX - rect.left) * (canvas.width / rect.width), y: (ev.clientY - rect.top) * (canvas.height / rect.height) };
  };
  const addMagneticPoint = (pt) => {
    if (!document.getElementById('magicMagnetic')?.checked || !magicState.baseImage) return pt;
    const data = magicState.baseImage.data, w = magicState.canvas.width, h = magicState.canvas.height;
    let best = pt, bestScore = -1;
    const px = Math.round(pt.x), py = Math.round(pt.y);
    for (let yy = -8; yy <= 8; yy++) for (let xx = -8; xx <= 8; xx++) {
      const x = px + xx, y = py + yy;
      if (x < 1 || y < 1 || x >= w - 1 || y >= h - 1) continue;
      const i = (y * w + x) * 4, ix = (y * w + x + 1) * 4, iy = ((y + 1) * w + x) * 4;
      const score = Math.abs(data[i] - data[ix]) + Math.abs(data[i+1] - data[ix+1]) + Math.abs(data[i+2] - data[ix+2]) + Math.abs(data[i] - data[iy]) + Math.abs(data[i+1] - data[iy+1]) + Math.abs(data[i+2] - data[iy+2]);
      if (score > bestScore) { bestScore = score; best = { x, y }; }
    }
    return best;
  };
  const drawBrush = (ev) => {
    if (!magicState.drawing || magicState.mode === 'lasso') return;
    ev.preventDefault();
    const { x, y } = pointer(ev);
    const size = Number(document.getElementById('magicBrushSize')?.value || 32);
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, size / 2, 0, Math.PI * 2);
    ctx.clip();
    if (magicState.mode === 'erase') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,1)';
      ctx.fillRect(x - size, y - size, size * 2, size * 2);
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(magicState.originalCanvas, x - size / 2, y - size / 2, size, size, x - size / 2, y - size / 2, size, size);
    }
    ctx.restore();
    magicState.baseImage = ctx.getImageData(0, 0, canvas.width, canvas.height);
  };
  canvas.addEventListener('pointerdown', (ev) => {
    const pt = addMagneticPoint(pointer(ev));
    if (magicState.mode === 'lasso') {
      magicState.drawing = true;
      magicState.lassoPoints = [pt];
      redrawMagicLassoOverlay();
      return;
    }
    magicState.drawing = true;
    canvas.setPointerCapture(ev.pointerId);
    drawBrush(ev);
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (magicState.mode === 'lasso' && magicState.drawing) {
      const pt = addMagneticPoint(pointer(ev));
      const pts = magicState.lassoPoints;
      const last = pts[pts.length - 1];
      if (!last || Math.hypot(last.x - pt.x, last.y - pt.y) > 5) {
        pts.push(pt);
        redrawMagicLassoOverlay();
      }
      return;
    }
    drawBrush(ev);
  });
  canvas.addEventListener('pointerup', () => { if (magicState.mode === 'lasso' && magicState.drawing) applyMagicLassoInternal(); magicState.drawing = false; });
  canvas.addEventListener('pointercancel', () => { magicState.drawing = false; });
}

async function applyMagicEraser() {
  if (magicState.index == null || !magicState.canvas) return;
  const blob = await blobFromCanvas(magicState.canvas, 'image/png');
  const old = bgProcessed.get(magicState.index);
  if (old?.url) URL.revokeObjectURL(old.url);
  bgProcessed.set(magicState.index, {
    blob,
    url: URL.createObjectURL(blob),
    name: `${safeBaseName(files[magicState.index].name)}-retocado.png`
  });
  closeMagicEraser();
  await renderBackgroundPreview(false);
  showStatus('<b>Retoque aplicado.</b><br>A imagem foi atualizada na prévia.');
}

window.openMagicEraser = openMagicEraser;
window.closeMagicEraser = closeMagicEraser;
window.setMagicMode = setMagicMode;
window.applyMagicEraser = applyMagicEraser;


window.undoBackgroundAt = async (index) => {
  const item = bgProcessed.get(index);
  if (item?.url) URL.revokeObjectURL(item.url);
  bgProcessed.delete(index);
  await renderBackgroundPreview(false);
  showStatus(`<b>Fundo restaurado.</b><br>A prévia voltou para a imagem original.`);
};

window.openImageZoom = async (index) => {
  const file = files[index];
  if (!file) return;
  const processed = bgProcessed.get(index);
  let img;
  if (processed?.blob) img = await loadImage(new File([processed.blob], processed.name, { type: 'image/png' }));
  else img = await loadImage(file);
  const modal = document.createElement('div');
  modal.className = 'image-zoom-modal show';
  modal.innerHTML = `<div class="image-zoom-card"><button class="modal-close" type="button"><i class='bx bx-x'></i></button><div class="image-zoom-head"><strong>${escapeHtml(processed?.name || file.name)}</strong><span>Use o controle para ampliar ou reduzir a visualização.</span><input type="range" min="40" max="240" value="100"></div><div class="image-zoom-stage"><img alt="Imagem ampliada"></div></div>`;
  document.body.appendChild(modal);
  const image = modal.querySelector('img');
  const slider = modal.querySelector('input');
  const url = URL.createObjectURL(await blobFromCanvas(drawToCanvas(img, img.naturalWidth, img.naturalHeight, null), 'image/png'));
  image.src = url;
  const sync = () => { image.style.transform = `scale(${Number(slider.value) / 100}) rotate(${imageRotations.get(index) || 0}deg)`; };
  slider.addEventListener('input', sync);
  sync();
  const close = () => { URL.revokeObjectURL(url); modal.remove(); };
  modal.querySelector('.modal-close').addEventListener('click', close);
  modal.addEventListener('click', ev => { if (ev.target === modal) close(); });
};

window.setMagicZoom = (value) => {
  const canvas = document.getElementById('magicCanvas');
  if (canvas) canvas.style.transform = `scale(${Number(value) / 100})`;
};


function getSelectedPdfPageIndices(rangeText, total, mode='all') {
  if (mode === 'ranges') {
    const parsed = parseRanges(rangeText, total);
    return parsed.length ? parsed : [];
  }
  return Array.from({ length: total }, (_, i) => i);
}
function pdfImageObjectToCanvas(imgObj) {
  if (!imgObj) return null;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (imgObj instanceof HTMLImageElement || imgObj instanceof ImageBitmap || imgObj instanceof HTMLCanvasElement) {
    canvas.width = imgObj.width || imgObj.naturalWidth;
    canvas.height = imgObj.height || imgObj.naturalHeight;
    ctx.drawImage(imgObj, 0, 0);
    return canvas;
  }
  const width = imgObj.width;
  const height = imgObj.height;
  const data = imgObj.data;
  if (!width || !height || !data) return null;
  canvas.width = width;
  canvas.height = height;
  const out = ctx.createImageData(width, height);
  const kind = imgObj.kind;
  if (kind === 3 || data.length === width * height * 4) {
    out.data.set(data.slice ? data.slice(0, out.data.length) : data);
  } else if (kind === 2 || data.length === width * height * 3) {
    for (let i = 0, j = 0; i < data.length && j < out.data.length; i += 3, j += 4) {
      out.data[j] = data[i];
      out.data[j + 1] = data[i + 1];
      out.data[j + 2] = data[i + 2];
      out.data[j + 3] = 255;
    }
  } else if (data.length >= width * height) {
    for (let i = 0, j = 0; i < width * height && j < out.data.length; i++, j += 4) {
      const v = data[i];
      out.data[j] = v; out.data[j + 1] = v; out.data[j + 2] = v; out.data[j + 3] = 255;
    }
  } else return null;
  ctx.putImageData(out, 0, 0);
  return canvas;
}
function getPdfPageObject(page, id) {
  return new Promise(resolve => {
    try {
      const found = page.objs.get(id, obj => resolve(obj));
      if (found) resolve(found);
    } catch (_) {
      try {
        const common = page.commonObjs.get(id, obj => resolve(obj));
        if (common) resolve(common);
      } catch (e) { resolve(null); }
    }
  });
}

function bytesToAscii(bytes, start, len) {
  let out = '';
  for (let i = start; i < Math.min(bytes.length, start + len); i++) out += String.fromCharCode(bytes[i]);
  return out;
}
function findBytes(bytes, pattern, from = 0) {
  outer: for (let i = from; i <= bytes.length - pattern.length; i++) {
    for (let j = 0; j < pattern.length; j++) if (bytes[i + j] !== pattern[j]) continue outer;
    return i;
  }
  return -1;
}
async function processFiles() {
  try {
    if (!ensureFiles(toolKey === 'merge' ? 2 : 1)) return;
    showStatus('Processando...');
    showProcessing('Aplicando a operação solicitada...', 'Processando arquivo');
    const map = {
      merge: mergePDFs,
      split: splitPDF,
      rotate: rotatePDFs,
      watermark: watermarkPDFs,
      organize: organizePDFs,
      scanPdf: scanImagesToPdf,
      editPdf: editPDFs,
      pageNumbers: addPageNumbersPDFs,
      cropPdf: cropPDFs,
      imageConvert: convertImages,
      imageResize: resizeImages,
      imageCompress: compressImages,
      imageBgRemove: removeImageBackgrounds
    };
    await map[toolKey]();
  } catch (error) {
    console.error(error);
    showStatus(`<b>Não foi possível processar.</b><br>${error.message || error}`);
  } finally {
    hideProcessing();
  }
}

async function mergePDFs() {
  const { PDFDocument, degrees } = PDFLib;
  const merged = await PDFDocument.create();
  if (pdfCustomOrder?.length) {
    const cache = new Map();
    for (const ref of pdfCustomOrder) {
      const file = files[ref.fileIndex];
      if (!file) continue;
      let src = cache.get(ref.fileIndex);
      if (!src) { src = await PDFDocument.load(await file.arrayBuffer()); cache.set(ref.fileIndex, src); }
      if (!shouldIncludePdfPage(ref.fileIndex, ref.pageIndex, src.getPageCount())) continue;
      const [page] = await merged.copyPages(src, [ref.pageIndex]);
      page.setRotation(degrees(effectiveRotateAngle(ref.fileIndex, ref.pageIndex)));
      merged.addPage(page);
    }
  } else {
    for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
      const file = files[fileIndex];
      const src = await PDFDocument.load(await file.arrayBuffer());
      const pageIndices = src.getPageIndices().filter(pageIndex => shouldIncludePdfPage(fileIndex, pageIndex, src.getPageCount()));
      const pages = await merged.copyPages(src, pageIndices);
      pages.forEach((p, idx) => { const originalIndex = pageIndices[idx]; p.setRotation(degrees(effectiveRotateAngle(fileIndex, originalIndex))); merged.addPage(p); });
    }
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
  const approxWidth = String(text).length * size * 0.55;
  const margin = 42;
  const xCenter = (width - approxWidth) / 2;
  const yCenter = (height - size) / 2;
  const map = {
    center: [xCenter, yCenter],
    'top-left': [margin, height - margin - size],
    'top-right': [Math.max(margin, width - approxWidth - margin), height - margin - size],
    'bottom-left': [margin, margin],
    'bottom-right': [Math.max(margin, width - approxWidth - margin), margin],
    'top-center': [xCenter, height - margin - size],
    'bottom-center': [xCenter, margin]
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


function drawTextPosition(page, text, size, pos, margin = 42) {
  const { width, height } = page.getSize();
  const approxWidth = String(text).length * size * 0.52;
  const map = {
    center: [(width - approxWidth) / 2, (height - size) / 2],
    'top-left': [margin, height - margin - size],
    'top-right': [width - approxWidth - margin, height - margin - size],
    'bottom-left': [margin, margin],
    'bottom-right': [width - approxWidth - margin, margin],
    'bottom-center': [(width - approxWidth) / 2, margin],
    'top-center': [(width - approxWidth) / 2, height - margin - size]
  };
  return map[pos] || map.center;
}

async function organizePDFs() {
  if ((getValue('organizeMode') || 'single') === 'zip') return rotatePDFs();
  return mergePDFs();
}

async function scanImagesToPdf() {
  const { PDFDocument } = PDFLib;
  const doc = await PDFDocument.create();
  const mode = getValue('scanPageSize') || 'a4';
  const orientation = getValue('scanOrientation') || 'auto';
  const A4 = [595.28, 841.89];
  const LETTER = [612, 792];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    let bytes = await file.arrayBuffer();
    const name = file.name.toLowerCase();
    const isPng = file.type === 'image/png' || name.endsWith('.png');
    const isJpg = file.type === 'image/jpeg' || name.endsWith('.jpg') || name.endsWith('.jpeg');
    let embedded;
    if (isPng) embedded = await doc.embedPng(bytes);
    else if (isJpg) embedded = await doc.embedJpg(bytes);
    else {
      const img = await loadImage(file);
      const canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, null);
      const pngBlob = await blobFromCanvas(canvas, 'image/png');
      embedded = await doc.embedPng(await pngBlob.arrayBuffer());
    }
    let width, height;
    if (mode === 'image') {
      width = embedded.width;
      height = embedded.height;
    } else {
      [width, height] = mode === 'letter' ? LETTER : A4;
      if (orientation === 'landscape' || (orientation === 'auto' && embedded.width > embedded.height)) [width, height] = [height, width];
    }
    const page = doc.addPage([width, height]);
    const scale = Math.min(width / embedded.width, height / embedded.height);
    const drawW = embedded.width * scale;
    const drawH = embedded.height * scale;
    page.drawImage(embedded, { x: (width - drawW) / 2, y: (height - drawH) / 2, width: drawW, height: drawH });
  }
  const blob = new Blob([await doc.save()], { type: 'application/pdf' });
  downloadBlob(blob, 'digitalizacoes-orbit-tools.pdf', 'application/pdf');
  showStatus(`<b>PDF gerado com sucesso.</b><br>${files.length} imagem(ns) convertida(s) em páginas.`);
}

async function editPDFs() {
  const { PDFDocument, StandardFonts } = PDFLib;
  const items = [];
  const textValue = getValue('editText') || 'Texto';
  const fontSize = Number(getValue('editFontSize') || 32);
  const opacity = Number(getValue('editOpacity') || 0.85);
  const color = hexToPdfRgb(getValue('editColor') || '#b565a7');
  const pos = getValue('editPosition') || 'center';
  for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
    const file = files[fileIndex];
    const src = await PDFDocument.load(await file.arrayBuffer());
    const out = await PDFDocument.create();
    const font = await out.embedFont(StandardFonts.HelveticaBold);
    const indices = src.getPageIndices().filter(pageIndex => shouldIncludePdfPage(fileIndex, pageIndex, src.getPageCount()));
    const pages = await out.copyPages(src, indices);
    pages.forEach((page, idx) => {
      const originalIndex = indices[idx];
      const [x, y] = drawTextPosition(page, textValue, fontSize, pos);
      page.drawText(textValue, { x, y, size: fontSize, font, color, opacity });
      out.addPage(page);
    });
    items.push({ name: `${safeBaseName(file.name)}-editado.pdf`, blob: new Blob([await out.save()], { type: 'application/pdf' }), type: 'application/pdf' });
  }
  await packageResults(items, 'pdfs-editados.zip');
  await renderPdfToolPreview();
  showStatus(`<b>Edição aplicada com sucesso.</b><br>Texto utilizado: ${escapeHtml(textValue)}.`);
}

async function addPageNumbersPDFs() {
  const { PDFDocument, StandardFonts } = PDFLib;
  const items = [];
  const size = Number(getValue('pageNumberSize') || 12);
  const start = Number(getValue('pageNumberStart') || 1);
  const pos = getValue('pageNumberPosition') || 'bottom-center';
  const color = hexToPdfRgb(getValue('pageNumberColor') || '#b565a7');
  for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
    const file = files[fileIndex];
    const src = await PDFDocument.load(await file.arrayBuffer());
    const out = await PDFDocument.create();
    const font = await out.embedFont(StandardFonts.HelveticaBold);
    const indices = src.getPageIndices().filter(pageIndex => shouldIncludePdfPage(fileIndex, pageIndex, src.getPageCount()));
    const pages = await out.copyPages(src, indices);
    pages.forEach((page, idx) => {
      const label = String(start + idx);
      const [x, y] = drawTextPosition(page, label, size, pos, 28);
      page.drawText(label, { x, y, size, font, color, opacity: 0.9 });
      out.addPage(page);
    });
    items.push({ name: `${safeBaseName(file.name)}-numerado.pdf`, blob: new Blob([await out.save()], { type: 'application/pdf' }), type: 'application/pdf' });
  }
  await packageResults(items, 'pdfs-numerados.zip');
  await renderPdfToolPreview();
  showStatus(`<b>Numeração aplicada com sucesso.</b>`);
}

async function cropPDFs() {
  const { PDFDocument } = PDFLib;
  const items = [];
  const top = Math.max(0, Number(getValue('cropTop') || 0));
  const bottom = Math.max(0, Number(getValue('cropBottom') || 0));
  const left = Math.max(0, Number(getValue('cropLeft') || 0));
  const right = Math.max(0, Number(getValue('cropRight') || 0));
  for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
    const file = files[fileIndex];
    const doc = await PDFDocument.load(await file.arrayBuffer());
    doc.getPages().forEach((page, pageIndex) => {
      const { width, height } = page.getSize();
      const crop = pdfCropRects.get(pageEditKey(fileIndex, pageIndex));
      if (crop) {
        const cropLeft = crop.x * width;
        const cropBottom = (1 - (crop.y + crop.h)) * height;
        const cropW = crop.w * width;
        const cropH = crop.h * height;
        page.setCropBox(cropLeft, cropBottom, Math.max(40,cropW), Math.max(40,cropH));
      } else {
        const cropW = Math.max(40, width - left - right);
        const cropH = Math.max(40, height - top - bottom);
        page.setCropBox(left, bottom, cropW, cropH);
      }
    });
    items.push({ name: `${safeBaseName(file.name)}-recortado.pdf`, blob: new Blob([await doc.save()], { type: 'application/pdf' }), type: 'application/pdf' });
  }
  await packageResults(items, 'pdfs-recortados.zip');
  await renderPdfToolPreview();
  showStatus(`<b>Recorte aplicado com sucesso.</b><br>As áreas definidas na prévia foram aplicadas ao PDF.`);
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
    let canvas = drawToCanvas(img, img.naturalWidth, img.naturalHeight, fill);
    canvas = applyImageCropRect(canvas, files.indexOf(file));
    canvas = applyImageRotation(canvas, files.indexOf(file));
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
