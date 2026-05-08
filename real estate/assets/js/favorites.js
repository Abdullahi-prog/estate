// Hamburger toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("toggle");
});

// Example favorites data
const favoritesData = [
  {
    title: "Luxury Villa",
    price: "$1,250,000 - Miami, FL",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&h=300&q=80"
  },
  {
    title: "Modern Mansion",
    price: "$3,500,000 - Beverly Hills, CA",
    img: "https://images.unsplash.com/photo-1599423300746-b62533397364?auto=format&fit=crop&w=400&h=300&q=80"
  },
  {
    title: "Cozy Cottage",
    price: "$650,000 - Boston, MA",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=400&h=300&q=80"
  }
];

// Load favorites dynamically
const favoritesGrid = document.getElementById("favoritesGrid");
const emptyMsg = document.getElementById("emptyMsg");

function loadFavorites() {
  if(favoritesData.length === 0){
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
    favoritesData.forEach(fav => {
      const card = document.createElement("div");
      card.classList.add("favorite-card");
      card.innerHTML = `
        <img src="${fav.img}" alt="${fav.title}">
        <div class="card-info">
          <h3>${fav.title}</h3>
          <p>${fav.price}</p>
          <button class="remove-btn">Remove</button>
        </div>
      `;
      favoritesGrid.appendChild(card);

      // Remove button
      card.querySelector(".remove-btn").addEventListener("click", () => {
        favoritesGrid.removeChild(card);
        if(favoritesGrid.children.length === 0) emptyMsg.style.display = "block";
      });
    });
  }
}

// Scroll reveal
function revealScroll() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if(elementTop < windowHeight - 100){
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealScroll);
window.addEventListener("load", () => {
  loadFavorites();
  revealScroll();
});