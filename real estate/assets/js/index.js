// CAROUSEL
const track = document.querySelector('.carousel-track');
const cards = document.querySelectorAll('.carousel-card');
const nextBtn = document.querySelector('.carousel-btn.next');
const prevBtn = document.querySelector('.carousel-btn.prev');
let currentIndex = 0;

function getVisibleCards(){
  const containerWidth = document.querySelector('.carousel-container').offsetWidth;
  return Math.floor(containerWidth/(cards[0].offsetWidth+20));
}
function updateCarousel(){
  track.style.transform = `translateX(${-currentIndex*(cards[0].offsetWidth+20)}px)`;
}
function updateButtons(){
  const visible = getVisibleCards();
  const maxIndex = cards.length-visible;
  prevBtn.style.display = currentIndex===0?'none':'block';
  nextBtn.style.display = currentIndex>=maxIndex?'none':'block';
}
updateButtons();
nextBtn.addEventListener('click',()=>{const visible=getVisibleCards(); if(currentIndex<cards.length-visible){currentIndex++; updateCarousel(); updateButtons();}});
prevBtn.addEventListener('click',()=>{if(currentIndex>0){currentIndex--; updateCarousel(); updateButtons();}});
window.addEventListener('resize',()=>{updateCarousel(); updateButtons();});

// HAMBURGER
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', ()=>{
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('toggle');
});