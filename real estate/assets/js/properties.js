// HAMBURGER MENU
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', ()=>{
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('toggle');
});

// FAVORITE HEARTS
const favorites = document.querySelectorAll('.favorite');
favorites.forEach(fav => {
  fav.addEventListener('click', ()=>{
    fav.classList.toggle('active');
  });
});

// QUICK VIEW MODAL
const modal = document.getElementById('quickViewModal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalPriceLocation = document.getElementById('modal-price-location');
const modalDetails = document.getElementById('modal-details');
const closeBtn = document.querySelector('.close-btn');
const viewButtons = document.querySelectorAll('.view-details');

viewButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const card = btn.closest('.property-card');
    modal.style.display = 'flex';
    modalImg.src = card.querySelector('img').src;
    modalTitle.textContent = card.querySelector('h3').textContent;
    modalPriceLocation.textContent = card.querySelector('p').textContent;
    modalDetails.textContent = card.querySelector('.overlay p').textContent;
  });
});

closeBtn.addEventListener('click', ()=>{
  modal.style.display = 'none';
});
window.addEventListener('click', e=>{
  if(e.target===modal){modal.style.display='none';}
});

// FILTERS
const typeFilter = document.getElementById('typeFilter');
const locationFilter = document.getElementById('locationFilter');
const minPrice = document.getElementById('minPrice');
const maxPrice = document.getElementById('maxPrice');
const applyBtn = document.getElementById('applyFilters');
const propertyCards = document.querySelectorAll('.property-card');

applyBtn.addEventListener('click', ()=>{
  propertyCards.forEach(card=>{
    const type = card.dataset.type;
    const location = card.dataset.location;
    const price = parseInt(card.dataset.price);

    let visible = true;
    if(typeFilter.value && typeFilter.value !== type) visible = false;
    if(locationFilter.value && locationFilter.value !== location) visible = false;
    if(minPrice.value && price < parseInt(minPrice.value)) visible = false;
    if(maxPrice.value && price > parseInt(maxPrice.value)) visible = false;

    card.style.display = visible ? 'block' : 'none';
  });
});

// PROPERTIES GRID SWIPE ON MOBILE
let startX = 0;
let isDragging = false;
const grid = document.querySelector('.properties-grid');

grid.addEventListener('touchstart', e=>{
  startX = e.touches[0].clientX;
  isDragging = true;
});

grid.addEventListener('touchmove', e=>{
  if(!isDragging) return;
  const currentX = e.touches[0].clientX;
  const diff = startX - currentX;
  grid.scrollLeft += diff;
  startX = currentX;
});

grid.addEventListener('touchend', e=>{
  isDragging = false;
});