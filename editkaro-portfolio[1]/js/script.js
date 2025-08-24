
// Minimal helper
const $ = (q, el=document) => el.querySelector(q);
const $$ = (q, el=document) => Array.from(el.querySelectorAll(q));

const grid = $('#grid');
const search = $('#search');
const filters = $('#filters');
const themeToggle = $('#themeToggle');
const lightbox = $('#lightbox');
const lightboxFrame = $('#lightboxFrame');
const closeLightbox = $('#closeLightbox');

let DATA = [];
let activeFilter = 'all';
let query = '';

// Render a card
const cardHTML = (item) => `
<article class="card" data-category="${item.category}" data-title="${item.title.toLowerCase()}" data-client="${(item.client||'').toLowerCase()}" data-tags="${(item.tags||[]).join(' ').toLowerCase()}">
  <div class="thumb">
    <img src="assets/${item.poster}" alt="${item.title} poster" loading="lazy" width="1200" height="675"/>
    <button class="play" data-video="${item.video}" aria-label="Play ${item.title}">
      <span class="icon"><img src="assets/icons/play.svg" alt="play"/></span>
    </button>
  </div>
  <div class="meta">
    <h3>${item.title}</h3>
    <div class="sub">
      <span>${labelFromCategory(item.category)}</span>
      <span aria-hidden="true">•</span>
      <span>${item.client || 'Client'}</span>
    </div>
    <div class="badges">
      ${(item.tags||[]).map(t => `<span class="badge">${t}</span>`).join('')}
    </div>
  </div>
</article>`;

function labelFromCategory(cat){
  const m = {
    'short-form':'Short Form',
    'long-form':'Long Form',
    'gaming':'Gaming',
    'football':'Football',
    'ecommerce':'eCommerce Ads',
    'documentary':'Documentary',
    'color-grading':'Color Grading',
    'anime':'Anime',
    'ads':'Ads'
  };
  return m[cat] || cat;
}

function render(){
  const items = DATA.filter(it => {
    const f = activeFilter === 'all' || it.category === activeFilter;
    if(!f) return false;
    if(!query) return true;
    const q = query.toLowerCase();
    return it.title.toLowerCase().includes(q)
      || (it.client||'').toLowerCase().includes(q)
      || (it.tags||[]).join(' ').toLowerCase().includes(q);
  });
  grid.innerHTML = items.map(cardHTML).join('');
}

async function load(){
  try{
    const res = await fetch('projects.json');
    DATA = await res.json();
    render();
  }catch(e){
    console.error('Failed to load projects.json', e);
    grid.innerHTML = '<p style="color:var(--muted)">Failed to load content.</p>';
  }
}

// Filters
filters.addEventListener('click', (e)=>{
  const btn = e.target.closest('.tag');
  if(!btn) return;
  $$('.tag', filters).forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
  btn.classList.add('active');
  btn.setAttribute('aria-selected','true');
  activeFilter = btn.dataset.filter || 'all';
  render();
});

// Search
search.addEventListener('input', (e)=>{
  query = e.target.value.trim();
  render();
});

// Lightbox open (delegation)
grid.addEventListener('click', (e)=>{
  const btn = e.target.closest('.play');
  if(!btn) return;
  const url = btn.dataset.video;
  // Replace '#' with your hosted video or YouTube link
  if(!url || url === '#'){
    alert('Replace the "video" field in projects.json with a YouTube or hosted video URL.');
    return;
  }
  lightbox.style.display = 'grid';
  lightbox.setAttribute('aria-hidden','false');
  // If YouTube, ensure embed format
  let embed = url;
  if(url.includes('youtube.com/watch?v=') || url.includes('youtu.be/')){
    const id = url.split('v=')[1]?.split('&')[0] || url.split('youtu.be/')[1];
    embed = 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0';
  }
  lightboxFrame.src = embed;
});

// Lightbox close
function closeLB(){
  lightboxFrame.src = '';
  lightbox.style.display = 'none';
  lightbox.setAttribute('aria-hidden','true');
}
closeLightbox.addEventListener('click', closeLB);
lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) closeLB(); });
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeLB(); });

// Theme toggle
(function initTheme(){
  const saved = localStorage.getItem('ek-theme') || 'dark';
  if(saved === 'light'){
    document.documentElement.classList.add('light');
  }
  themeToggle.addEventListener('click', ()=>{
    document.documentElement.classList.toggle('light');
    localStorage.setItem('ek-theme', document.documentElement.classList.contains('light') ? 'light' : 'dark');
  });
})();

// Lazy load on start
load();
