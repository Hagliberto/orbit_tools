const starMenu = document.getElementById('starMenu');
const menuToggle = document.getElementById('menuToggle');
const activeIcon = document.getElementById('activeIcon');
const pageName = document.getElementById('pageName');
const pageType = document.getElementById('pageType');
const dynamicBg = document.getElementById('dynamicBg');
const menuItems = Array.from(document.querySelectorAll('.menu-item'));

let autoCycleInterval;
let currentIndex = 0;
let hoverLocked = false;

const curtain = document.createElement('div');
curtain.className = 'transition-curtain';
document.body.appendChild(curtain);

function setDefaultCenter() {
  activeIcon.innerHTML = "<i class='bx bx-magic-wand'></i>";
  activeIcon.style.color = '#67e8f9';
  pageName.textContent = 'Orbit Tools';
  pageName.style.color = '#e0f2fe';
  pageType.textContent = 'PDF e imagens';
  dynamicBg.style.background = 'radial-gradient(circle at center, rgba(96,165,250,.14) 0%, rgba(34,211,238,.07) 22%, transparent 58%)';
}

function highlightItem(item) {
  menuItems.forEach(el => el.classList.remove('highlight'));
  if (!item) {
    setDefaultCenter();
    return;
  }
  const icon = item.dataset.icon;
  const name = item.dataset.name;
  const type = item.dataset.type;
  const color = item.style.getPropertyValue('--color');
  item.classList.add('highlight');
  starMenu.classList.add('show-info');
  activeIcon.innerHTML = `<i class='bx ${icon}'></i>`;
  activeIcon.style.color = color;
  pageName.textContent = name;
  pageName.style.color = color;
  pageType.textContent = type;
  dynamicBg.style.background = `radial-gradient(circle at center, ${hexToRgba(color, .20)} 0%, rgba(255,255,255,.02) 26%, transparent 64%)`;
}

function hexToRgba(hex, alpha) {
  const clean = hex.trim().replace('#', '');
  const normalized = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const num = parseInt(normalized, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function openMenu() {
  starMenu.classList.add('active');
  highlightItem(menuItems[currentIndex]);
  startAutoCycle();
}

function closeMenu() {
  starMenu.classList.remove('active');
  starMenu.classList.remove('show-info');
  stopAutoCycle();
  menuItems.forEach(el => el.classList.remove('highlight'));
  setDefaultCenter();
}

menuToggle.addEventListener('click', () => {
  if (starMenu.classList.contains('active')) closeMenu();
  else openMenu();
});

menuToggle.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    menuToggle.click();
  }
});

menuItems.forEach((item, index) => {
  item.addEventListener('mouseenter', () => {
    hoverLocked = true;
    stopAutoCycle();
    highlightItem(item);
  });
  item.addEventListener('mouseleave', () => {
    hoverLocked = false;
    if (starMenu.classList.contains('active')) startAutoCycle();
  });
  item.addEventListener('click', e => {
    e.preventDefault();
    const targetUrl = item.href;
    const color = item.style.getPropertyValue('--color');
    closeMenu();
    document.documentElement.style.setProperty('--curtain-color', color);
    curtain.classList.remove('active', 'slide-up', 'iris', 'doors');
    const anims = ['slide-up', 'iris', 'doors'];
    curtain.classList.add(anims[index % anims.length]);
    setTimeout(() => curtain.classList.add('active'), 220);
    setTimeout(() => { window.location.href = targetUrl; }, 880);
  });
});

function startAutoCycle() {
  if (autoCycleInterval) return;
  autoCycleInterval = setInterval(() => {
    if (!starMenu.classList.contains('active') || hoverLocked) return;
    highlightItem(menuItems[currentIndex]);
    currentIndex = (currentIndex + 1) % menuItems.length;
  }, 1800);
}

function stopAutoCycle() {
  if (autoCycleInterval) {
    clearInterval(autoCycleInterval);
    autoCycleInterval = null;
  }
}

setDefaultCenter();
window.addEventListener('load', () => {
  setTimeout(() => openMenu(), 160);
});
