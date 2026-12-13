const navItems=[['Beranda','index.html','home'],['Tentang','tentang.html','about'],['Atlet','atlet.html','athletes'],['Cabang','cabang.html','branches'],['Prestasi','prestasi.html','achievements'],['Kepengurusan','kepengurusan.html','team'],['Berita','berita.html','news'],['Galeri','galeri.html','gallery'],['Kontak','kontak.html','contact']];
const page=document.body.dataset.page||'home';
const header=document.getElementById('site-header');
if(header){header.innerHTML='<div class="top-stripe"></div><header class="site-header"><div class="nav-wrap"><a class="brand" href="index.html"><span class="brand-seal">BMW<small>TEAM</small></span><span class="brand-text">BMW TEAM<span>INDONESIA</span></span></a><button class="menu-toggle" aria-expanded="false" aria-label="Buka menu">MENU ☰</button><nav class="main-nav" aria-label="Navigasi utama">'+navItems.map(([label,url,key])=>'<a '+(page===key?'class="active" ':'')+'href="'+url+'">'+label+'</a>').join('')+'</nav></div></header>';const toggle=header.querySelector('.menu-toggle'),nav=header.querySelector('.main-nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'TUTUP ✕':'MENU ☰'});}
const footer=document.getElementById('site-footer');if(footer)footer.innerHTML='<footer class="site-footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="index.html"><span class="brand-seal">BMW<small>TEAM</small></span><span class="brand-text" style="color:white">BMW TEAM<span>INDONESIA</span></span></a><p class="footer-copy">BERANI MENGAMBIL RESIKO WUJUDKAN PRESTASI GEMILANG. PENCAK SILAT ROAD TO OLYMPIC.</p></div><div><h3 class="footer-title">JELAJAHI</h3><div class="footer-links"><a href="tentang.html">Tentang Kami</a><a href="atlet.html">Atlet</a><a href="cabang.html">Cabang</a><a href="prestasi.html">Prestasi</a><a href="kepengurusan.html">Kepengurusan</a></div></div><div><h3 class="footer-title">INFORMASI</h3><div class="footer-links"><a href="berita.html">Berita & Kegiatan</a><a href="galeri.html">Galeri</a><a href="kontak.html">Kontak</a></div></div></div><div class="footer-bottom"><span>© '+new Date().getFullYear()+' BMW TEAM INDONESIA</span><span>BERANI • DISIPLIN • BERPRESTASI</span></div></div></footer>';
document.querySelectorAll('form[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const msg=form.querySelector('[data-form-message]');if(msg)msg.textContent='Terima kasih. Formulir ini masih berupa tampilan awal dan belum terhubung ke layanan pengiriman pesan.';}));

/* Progressive motion: ticker, reveal, and image framing */
(()=>{
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ticker=document.querySelector('.ticker');
  if(ticker&&!ticker.dataset.motionReady){
    const original=ticker.innerHTML;
    ticker.innerHTML='<div class="ticker-track"><span>'+original+'</span><span aria-hidden="true">'+original+'</span></div>';
    ticker.dataset.motionReady='true';
  }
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
