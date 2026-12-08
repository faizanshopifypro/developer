const menuButton=document.querySelector('.menu');const mobileMenu=document.querySelector('.mobile-menu');if(menuButton&&mobileMenu){menuButton.addEventListener('click',()=>{const open=mobileMenu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';if(!open){mobileMenu.querySelectorAll('.nav-item.open').forEach(function(item){item.classList.remove('open');var p=item.querySelector('.nav-parent');if(p)p.setAttribute('aria-expanded','false')})}});mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileMenu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰'}));mobileMenu.querySelectorAll('.nav-item.has-sub > .nav-parent').forEach(function(parent){parent.addEventListener('click',function(e){e.preventDefault();var item=parent.closest('.nav-item');var open=item.classList.toggle('open');parent.setAttribute('aria-expanded',String(open))})})}
const locationData={
 eagle:{src:'https://visitaruba365.com/_next/image?q=75&url=https%3A%2F%2Fsrv1772189.hstgr.cloud%2Fstorage%2Fv1%2Fobject%2Fpublic%2Faruba%2Fbeachs%2Fd85dfaf8-e10c-4ac6-9532-7e60bd2f5123%2Fstock_wikimedia_24322552_medium.webp&w=3840',fallback:'https://static.wixstatic.com/media/58cfaa_7e1aa9243cbf42dc84fbb41853ab3a0c~mv2.jpg/v1/fill/w_980%2Ch_653%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/58cfaa_7e1aa9243cbf42dc84fbb41853ab3a0c~mv2.jpg',alt:'Fofoti tree and shoreline at Eagle Beach, Aruba',caption:'Eagle Beach · Iconic fofoti shoreline',description:'Wide white sand, calm Caribbean water and Aruba’s iconic wind-shaped fofoti trees — a classic setting for golden-hour portraits.'},
 arashi:{src:'https://www.arubaplaybook.com/_next/image?q=75&url=%2Fimages%2Fbeaches%2Farashi-beach.jpg&w=1200',fallback:'https://static.wixstatic.com/media/58cfaa_94c770af43004bb4a2f943ecc1f736fa~mv2.jpg/v1/fill/w_487%2Ch_325%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/58cfaa_94c770af43004bb4a2f943ecc1f736fa~mv2.jpg',alt:'Arashi Beach with clear turquoise water, Aruba',caption:'Arashi Beach · Clear water and soft sand',description:'A relaxed cove with pale sand, clear water and a natural coastal feel — lovely for easygoing couple and family sessions.'},
 boca:{src:'https://www.myarubaguide.com/Discover_Aruba/aruba-magazine-62-scaled.jpg?version=4171&width=1020',fallback:'https://static.wixstatic.com/media/58cfaa_0fb74f3958e0429e85fdba2bf93b526c~mv2.jpg/v1/fill/w_729%2Ch_486%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/58cfaa_0fb74f3958e0429e85fdba2bf93b526c~mv2.jpg',alt:'Boca Catalina beach and turquoise water, Aruba',caption:'Boca Catalina · A quiet turquoise cove',description:'A smaller, intimate beach framed by vivid blue water and a little greenery — ideal for close, personal moments.'},
 tres:{src:'https://cdn.island-hop.com/attractions/aruba-tres-trapi-beach/1080.webp',fallback:'https://api.twistour.com/storage/images/landmark_cover/2542/responsive-images/tres-trapi-beach-aruba___cover_1920_1200.webp',alt:'Rocky limestone edge and clear water at Tres Trapi, Aruba',caption:'Tres Trapi · Rugged rocks and clear water',description:'A distinctive rocky coastline with transparent water and natural textures for a more adventurous, editorial backdrop.'},
 dunes:{src:'https://lp-cms-production.imgix.net/2021-11/California-Lighthouse-Aruba.jpg?auto=format%2Ccompress&fit=crop&q=72',fallback:'https://i0.wp.com/pecksen.com/wp-content/uploads/2019/10/20191009-aruba-00015-edit.jpg?resize=4131%2C2324&ssl=1',alt:'Aruba’s dry coastal landscape with cacti and California Lighthouse',caption:'Aruba Sand Dunes · Desert textures and open space',description:'Aruba’s sunlit, arid landscape, sculptural cacti and open horizon bring a warm, cinematic contrast to beach portraits.'}
};
const locationImage=document.getElementById('locationImage');
function loadLocationImage(data){
 const nextImage=new Image();nextImage.referrerPolicy='no-referrer';
 nextImage.onload=()=>{locationImage.style.opacity='0';window.setTimeout(()=>{locationImage.src=nextImage.src;locationImage.alt=data.alt;var _lc=document.getElementById('locationCaption');if(_lc)_lc.textContent=data.caption;var _ld=document.getElementById('locationDescription');if(_ld)_ld.textContent=data.description;locationImage.style.opacity='1'},120)};
 nextImage.onerror=()=>{if(data.fallback&&nextImage.src!==data.fallback){nextImage.src=data.fallback}else{locationImage.alt=data.alt+' (image unavailable)';locationImage.style.opacity='1';var _lc=document.getElementById('locationCaption');if(_lc)_lc.textContent=data.caption;var _ld=document.getElementById('locationDescription');if(_ld)_ld.textContent=data.description+' Image unavailable? Check your internet connection.'}};
 nextImage.src=data.src;
}
if(locationImage)locationImage.onerror=()=>{const active=document.querySelector('.location-filter.active');if(active){const data=locationData[active.dataset.location];if(data&&data.fallback&&locationImage.src!==data.fallback)locationImage.src=data.fallback}};
document.querySelectorAll('.location-filter').forEach(button=>button.addEventListener('click',()=>{const data=locationData[button.dataset.location];if(!data)return;document.querySelectorAll('.location-filter').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});loadLocationImage(data)}));
const reviews=[{quote:'Truly amazing to work with. Highly recommend to anyone traveling to Aruba for engagement or wedding pictures. Thank you!!!',author:'D’Angelo Tines · Client'},{quote:'We had a wonderful experience with Ricardo! He took our family photos on our Thanksgiving trip to Aruba. We love the finished photos!',author:'Allison Etzkorn · Client'},{quote:'We met Ricardo through our wedding planner, The Little One Aruba. He exceeded all our expectations, we love our photos and everyone who sees them says the same.',author:'Nicki France · Client'}];let reviewIndex=0;function showReview(index){var _q=document.getElementById('reviewQuote'),_a=document.getElementById('reviewAuthor');if(!_q||!_a)return;reviewIndex=(index+reviews.length)%reviews.length;_q.textContent=reviews[reviewIndex].quote;_a.textContent=reviews[reviewIndex].author;document.querySelectorAll('.review-dot').forEach((dot,i)=>dot.classList.toggle('active',i===reviewIndex))}var _rp=document.getElementById('reviewPrev'),_rn=document.getElementById('reviewNext');if(_rp)_rp.addEventListener('click',()=>showReview(reviewIndex-1));if(_rn)_rn.addEventListener('click',()=>showReview(reviewIndex+1));document.querySelectorAll('.review-dot').forEach(dot=>dot.addEventListener('click',()=>showReview(Number(dot.dataset.review))));


/* ===== Animations + Portfolio + Reviews — all guarded, never throws ===== */
(function(){
  // Nav shadow + hero parallax (guarded)
  var nav = document.querySelector('.nav');
  var heroImg = document.querySelector('.hero > img');
  window.addEventListener('scroll', function(){
    if(nav) nav.classList.toggle('scrolled', window.scrollY > 10);
    if(heroImg && window.scrollY < window.innerHeight){ heroImg.style.transform = 'translateY(' + (window.scrollY * 0.12) + 'px) scale(1.04)'; }
  }, {passive:true});
  // Reveal on scroll — only elements that are NOT portfolio items (those must never be opacity:0)
  var revealEls = document.querySelectorAll('[data-reveal]');
  if('IntersectionObserver' in window && revealEls.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, {threshold: 0.1});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }
  // Stagger: give sections a soft cascade
  document.querySelectorAll('.service, .blog-card').forEach(function(el, i){ el.style.transitionDelay = (i % 3) * 0.08 + 's'; });

  // Review slider auto-advance (only if slider exists on this page)
  var rq = document.getElementById('reviewQuote');
  if(rq){
    var auto = setInterval(function(){ var n = document.getElementById('reviewNext'); if(n) n.click(); }, 6000);
    var controls = document.querySelector('.review-controls');
    if(controls){ controls.addEventListener('mouseenter', function(){ clearInterval(auto); }); }
  }

  // Portfolio filter — gallery items, niche panels, and section copy
  // Skip if the page already bound filters via its inline script (portfolio.html)
  var pfBtns = document.querySelectorAll('.pf-filters .pf-tab');
  if(pfBtns.length && !document.documentElement.dataset.pfBound){
    document.documentElement.dataset.pfBound = '1';
    var items = document.querySelectorAll('.pf-item');
    var panels = document.querySelectorAll('.pf-panel');
    var empty = document.querySelector('.pf-empty');
    var kicker = document.getElementById('pfKicker');
    var heading = document.getElementById('pfHeading');
    var intro = document.getElementById('pfIntro');
    var copy = {
      all: {
        kicker: 'Selected work',
        heading: 'Stories that feel<br><em>like you.</em>',
        intro: 'Tap any photo to view it larger. Every gallery is delivered the same way — professionally edited, high-resolution, in a private online gallery.'
      },
      weddings: {
        kicker: 'Wedding photography · Aruba',
        heading: 'Vows, light,<br><em>and the quiet in-between.</em>',
        intro: 'Destination weddings and intimate elopements across Aruba — calm coverage from first look to last light, delivered in a private online gallery.'
      },
      family: {
        kicker: 'Family & couples · Aruba',
        heading: 'Relaxed sessions,<br><em>real connection.</em>',
        intro: 'Beach sessions for couples, families, and multi-generational trips — natural prompts, kid-friendly pacing, and soft island light.'
      }
    };
    function applyFilter(f){
      var shown = 0;
      var text = copy[f] || copy.all;
      pfBtns.forEach(function(x){ var on = x.dataset.filter === f; x.classList.toggle('active', on); x.setAttribute('aria-pressed', String(on)); });
      items.forEach(function(it){
        var show = (f === 'all' || it.dataset.category === f);
        it.classList.toggle('is-hidden', !show);
        it.classList.remove('pf-in');
        if(show){ shown++; void it.offsetWidth; it.classList.add('pf-in'); }
      });
      panels.forEach(function(panel){
        var niche = panel.getAttribute('data-panel');
        var show = (f === 'all') || (niche === f);
        panel.classList.toggle('is-hidden', !show);
      });
      if(kicker) kicker.textContent = text.kicker;
      if(heading) heading.innerHTML = text.heading;
      if(intro) intro.textContent = text.intro;
      if(empty) empty.hidden = shown !== 0;
      if(history.replaceState){
        history.replaceState(null, '', f === 'all' ? (location.pathname + location.search) : ('#' + f));
      }
    }
    pfBtns.forEach(function(b){ b.addEventListener('click', function(){ applyFilter(b.dataset.filter); }); });
    var h = (location.hash || '').replace('#','');
    if(h === 'weddings' || h === 'family'){ applyFilter(h); }
  }

  // Lightbox
  var lb = document.getElementById('lightbox');
  if(lb){
    var lbImg = document.getElementById('lightboxImg'), lbCap = document.getElementById('lightboxCap');
    document.querySelectorAll('.pf-item').forEach(function(it){
      it.addEventListener('click', function(){
        var img = it.querySelector('img'), cap = it.querySelector('figcaption strong');
        if(!img) return;
        lbImg.src = img.src; lbImg.alt = img.alt; lbCap.textContent = cap ? cap.textContent : '';
        lb.hidden = false; document.body.style.overflow = 'hidden';
      });
    });
    var close = function(){ lb.hidden = true; document.body.style.overflow = ''; };
    var cbtn = lb.querySelector('.lightbox-close'); if(cbtn) cbtn.addEventListener('click', close);
    lb.addEventListener('click', function(e){ if(e.target === lb) close(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !lb.hidden) close(); });
  }

  // Proposals hero nav — set active on click (How it works / What’s included / Questions)
  var heroNav = document.querySelectorAll('.page-hero .pf-filters a.location-filter');
  if(heroNav.length){
    heroNav.forEach(function(link){
      link.addEventListener('click', function(){
        heroNav.forEach(function(a){ a.classList.toggle('active', a === link); });
      });
    });
  }
})();
