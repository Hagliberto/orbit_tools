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
  ['bx-eraser', '#f87171']
];
(function initMenuCarouselButtons(){
  document.querySelectorAll('.menu-carousel-btn').forEach(btn => {
    const iconWrap = btn.querySelector('.carousel-icon');
    let idx = 0;
    const paint = () => {
      const [icon, color] = HOME_TOOL_ICONS[idx];
      iconWrap.innerHTML = `<i class='bx ${icon}'></i>`;
      iconWrap.style.color = color;
      iconWrap.style.boxShadow = `0 0 20px ${color}33, inset 0 0 0 1px rgba(255,255,255,.08)`;
      iconWrap.style.transform = 'scale(1.08)';
      setTimeout(() => iconWrap.style.transform = 'scale(1)', 180);
      idx = (idx + 1) % HOME_TOOL_ICONS.length;
    };
    paint();
    setInterval(paint, 1200);
  });
})();
