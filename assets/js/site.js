const navItems=[
  {label:'Beranda',url:'index.html',active:['home']},
  {label:'Profil',active:['about','team','branches'],items:[['Tentang Kami','tentang.html'],['Kepengurusan','kepengurusan.html'],['Cabang','cabang.html']]},
  {label:'Atlet',url:'atlet.html',active:['athletes']},
  {label:'Prestasi',url:'prestasi.html',active:['achievements']},
  {label:'Kejuaraan',url:'kejuaraan.html',active:['championships','competitions']},
  {label:'Partnership',url:'partnership.html',active:['partnership']},
  {label:'Informasi',active:['news','gallery','contact'],items:[['Berita & Kegiatan','berita.html'],['Galeri','galeri.html'],['Kontak','kontak.html']]}
]
const page=document.body.dataset.page||'home';
/* Resolve shared navigation assets and links from nested album pages */
const siteRoot=location.pathname.includes('/galeri/')?'../':'';
const resolveSitePaths=container=>{
  if(!container||!siteRoot)return;
  container.querySelectorAll('a[href]').forEach(el=>{
    const href=el.getAttribute('href');
    if(href&&!/^(https?:|#|\/|\.\.\/)/i.test(href))el.setAttribute('href',siteRoot+href);
  });
  container.querySelectorAll('img[src]').forEach(el=>{
    const src=el.getAttribute('src');
    if(src&&!/^(https?:|data:|\/|\.\.\/)/i.test(src))el.setAttribute('src',siteRoot+src);
  });
};
const header=document.getElementById('site-header');
if(header){header.innerHTML='<div class="top-stripe"></div><header class="site-header"><div class="nav-wrap"><a class="brand" href="index.html"><img class="brand-logo" src="assets/images/logo-bmw-indo.png?v=logo-asli-20261214" alt="Logo BMW Team Indonesia"><span class="brand-text">BMW TEAM<span>INDONESIA</span></span></a><button class="menu-toggle" type="button" aria-expanded="false" aria-label="Buka menu"><span class="menu-label">MENU</span><span class="menu-icon" aria-hidden="true"><i></i><i></i><i></i></span></button><nav class="main-nav" aria-label="Navigasi utama">'+navItems.map(item=>{const active=item.active.includes(page);if(item.items){return '<details class="nav-group" '+(active?'data-active="true"':'')+'><summary>'+item.label+'</summary><div class="nav-submenu">'+item.items.map(([label,url])=>'<a '+(url===location.pathname.split('/').pop()?'class="active" ':'')+'href="'+url+'">'+label+'</a>').join('')+'</div></details>';}return '<a '+(active?'class="active" ':'')+'href="'+item.url+'">'+item.label+'</a>';}).join('')+'</nav></div></header>';const toggle=header.querySelector('.menu-toggle'),nav=header.querySelector('.main-nav');const setMenu=open=>{nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Tutup menu':'Buka menu');toggle.querySelector('.menu-label').textContent=open?'TUTUP':'MENU'};toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',event=>{if(event.key==='Escape'){setMenu(false);nav.querySelectorAll('.nav-group[open]').forEach(group=>group.removeAttribute('open'));}});document.addEventListener('click',event=>{if(!header.contains(event.target))setMenu(false)});nav.querySelectorAll('.nav-group').forEach(group=>group.addEventListener('toggle',()=>{if(group.open)nav.querySelectorAll('.nav-group').forEach(other=>{if(other!==group)other.removeAttribute('open')})}));resolveSitePaths(header);}
const footer=document.getElementById('site-footer');if(footer)footer.innerHTML='<footer class="site-footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="index.html"><img class="brand-logo" src="assets/images/logo-bmw-indo.png?v=logo-asli-20261214" alt="Logo BMW Team Indonesia"><span class="brand-text" style="color:white">BMW TEAM<span>INDONESIA</span></span></a><p class="footer-copy"><strong>BERANI MENGAMBIL RESIKO<br>WUJUDKAN PRESTASI GEMILANG</strong><br><span>PENCAK SILAT ROAD TO OLYMPIC</span></p></div><div><h3 class="footer-title">JELAJAHI</h3><div class="footer-links"><a href="tentang.html">Tentang Kami</a><a href="atlet.html">Atlet</a><a href="cabang.html">Cabang</a><a href="prestasi.html">Prestasi</a><a href="kejuaraan.html">Kejuaraan</a><a href="partnership.html">Partnership</a><a href="kepengurusan.html">Kepengurusan</a></div></div><div><h3 class="footer-title">INFORMASI</h3><div class="footer-links"><a href="berita.html">Berita & Kegiatan</a><a href="galeri.html">Galeri</a><a href="kontak.html">Kontak</a></div></div></div><div class="footer-social"><h3 class="footer-title">IKUTI KAMI</h3><div class="footer-social-links"><a href="https://www.instagram.com/official.bmwteamindonesia/" target="_blank" rel="noopener noreferrer" aria-label="Instagram BMW Team Indonesia"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg><span>@official.bmwteamindonesia</span></a><a href="https://www.tiktok.com/@bmwsilatteam" target="_blank" rel="noopener noreferrer" aria-label="TikTok BMW Silat Team"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.1a4.1 4.1 0 1 1-3.5-4.05v3.05a1.1 1.1 0 1 0 .5 1V3h3c.2 2.2 1.5 3.8 4 4.2v3.1A8 8 0 0 1 14 8.5" fill="currentColor"/></svg><span>@bmwsilatteam</span></a></div></div></div><div class="footer-bottom"><span>© 2026 BMW TEAM INDONESIA • HAK CIPTA BMW TEAM INDONESIA</span><span>BERANI MENGAMBIL RESIKO, WUJUDKAN PRESTASI GEMILANG<br>PENCAK SILAT ROAD TO OLYMPIC</span></div></div></footer>';resolveSitePaths(footer);
document.querySelectorAll('form[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const msg=form.querySelector('[data-form-message]');if(msg)msg.textContent='Terima kasih. Formulir ini masih berupa tampilan awal dan belum terhubung ke layanan pengiriman pesan.';}));

/* Progressive motion: ticker, reveal, and image framing */
(()=>{
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.hero-content,.section-heading,.two-col>div,.roadmap-inner>*,.cta-inner>*,.content-card,.contact-item,.gallery-placeholder>div,.empty-state,.branch-card,.branch-map').forEach(el=>el.classList.add('reveal'));
  document.querySelectorAll('.content-card img,.contact-item img,.gallery-placeholder img,.athlete-photo img,.profile-photo img').forEach(img=>img.parentElement.classList.add('photo-motion'));
  if(reduce||!('IntersectionObserver' in window)){
    document.querySelectorAll('.reveal').forEach(el=>el.classList.add('is-visible'));
    return;
  }
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
    });
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
})();


/* Gallery archive cover slideshow — full subject visible, seamless crossfade */
(()=>{
  const first=document.querySelector('[data-gallery-slideshow]');
  if(!first)return;
  const photos=[
    'bmw-indo-1.jpg','bmw-indo-2.jpg','bmw-indo-3.jpg','bmw-indo-4.jpg',
    'bmw-indo-5.jpg','bmw-indo-6.jpg','bmw-indo-7.jpg','bmw-indo-8.jpg',
    'bmw-indo-9.jpg','bmw-indo-10.jpg','bmw-indo-11.jpg',
    'assets/images/bmw-indo.jpg','assets/images/bmw-indo2.jpg','assets/images/bmw-indo3.jpg'
  ];
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const makeLayer=(source,kind)=>{
    const layer=source.cloneNode(false);
    layer.removeAttribute('data-gallery-slideshow');
    layer.removeAttribute('alt');
    layer.className='gallery-slideshow-'+kind;
    return layer;
  };
  const firstBackdrop=makeLayer(first,'backdrop is-active');
  const second=makeLayer(first,'layer');
  const secondBackdrop=makeLayer(first,'backdrop');
  first.classList.add('gallery-slideshow-layer','is-active');
  first.parentElement.append(firstBackdrop,secondBackdrop,second);
  let active=first,inactive=second;
  let activeBackdrop=firstBackdrop,inactiveBackdrop=secondBackdrop;
  let index=0,busy=false;
  const showNext=()=>{
    if(busy)return;
    const next=(index+1)%photos.length;
    const preload=new Image();
    busy=true;
    preload.onload=()=>{
      inactive.src=photos[next];
      inactiveBackdrop.src=photos[next];
      requestAnimationFrame(()=>{
        inactive.classList.add('is-active');
        inactiveBackdrop.classList.add('is-active');
        active.classList.remove('is-active');
        activeBackdrop.classList.remove('is-active');
        [active,inactive]=[inactive,active];
        [activeBackdrop,inactiveBackdrop]=[inactiveBackdrop,activeBackdrop];
        index=next;
        window.setTimeout(()=>{busy=false;},900);
      });
    };
    preload.onerror=()=>{busy=false;};
    preload.src=photos[next];
  };
  window.setInterval(showNext,3600);
})();