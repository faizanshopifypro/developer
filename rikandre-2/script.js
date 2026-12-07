const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
    menuButton.setAttribute('aria-label','Open menu');
  }));
}
const track=document.querySelector('.testimonial-track');
const slides=track?[...track.children]:[];
let current=0;
function moveSlide(n){
  if(!track||!slides.length)return;
  current=(n+slides.length)%slides.length;
  track.style.transform=`translateX(-${current*100}%)`;
  const counter=document.querySelector('.slide-count');
  if(counter)counter.textContent=`0${current+1} / 0${slides.length}`;
}
document.querySelector('.prev')?.addEventListener('click',()=>moveSlide(current-1));
document.querySelector('.next')?.addEventListener('click',()=>moveSlide(current+1));
const form=document.querySelector('#contact-form');
form?.addEventListener('submit',e=>{
  e.preventDefault();
  const note=document.querySelector('#form-note');
  note.textContent='Thanks for reaching out. This preview form is not connected yet — connect it to your email or form service before publishing.';
  form.reset();
});
