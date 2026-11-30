
const cars = [
  {
    name: "Toyota Corolla 2020",
    price: "400,000 DZD",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800",
    category: "Toyota"
  },
  {
    name: "Honda Civic 2019",
    price: "380,000 DZD",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800",
    category: "Honda"
  },
  {
    name: "Mercedes C-Class 2018",
    price: "650,000 DZD",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
    category: "Mercedes"
  },
  {
    name: "BMW 320i 2021",
    price: "700,000 DZD",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
    category: "BMW"
  }
];

const translations = {
  en: {
    title: "Find Your Perfect Car",
    subtitle: "Browse trusted car listings",
    featured: "Featured Listings",
    search: "Search cars...",
    browse: "Browse",
    sell: "Sell Your Car"
  },
  ar: {
    title: "اعثر على سيارتك المثالية",
    subtitle: "تصفح إعلانات السيارات الموثوقة",
    featured: "السيارات المميزة",
    search: "ابحث عن سيارة...",
    browse: "تصفح",
    sell: "اعرض سيارتك للبيع"
  },
  fr: {
    title: "Trouvez votre voiture idéale",
    subtitle: "Consultez des annonces fiables",
    featured: "Annonces en vedette",
    search: "Rechercher une voiture...",
    browse: "Parcourir",
    sell: "Vendre votre voiture"
  }
};

function displayCars(list = cars) {
  const grid = document.getElementById("carGrid");

  if (!grid) return;

  grid.innerHTML = list.map(car => `
    <div class="car-card">
      <img src="${car.image}" alt="${car.name}" loading="lazy">
      <h3>${car.name}</h3>
      <p class="price">${car.price}</p>
      <p>${car.category}</p>
    </div>
  `).join("");
}

function searchCars() {
  const input = document.getElementById("searchInput");
  if (!input) return;

  const query = input.value.toLowerCase();

  const results = cars.filter(car =>
    car.name.toLowerCase().includes(query) ||
    car.category.toLowerCase().includes(query)
  );

  displayCars(results);
}

function changeLanguage(language) {
  const texts = translations[language];
  if (!texts) return;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  const title = document.getElementById("heroTitle");
  const subtitle = document.getElementById("heroSubtitle");
  const featured = document.getElementById("featuredTitle");
  const search = document.getElementById("searchInput");
  const browse = document.getElementById("browseButton");
  const sell = document.getElementById("sellButton");

  if (title) title.textContent = texts.title;
  if (subtitle) subtitle.textContent = texts.subtitle;
  if (featured) featured.textContent = texts.featured;
  if (search) search.placeholder = texts.search;
  if (browse) browse.textContent = texts.browse;
  if (sell) sell.textContent = texts.sell;
}

document.addEventListener("DOMContentLoaded", () => {
  displayCars();

  const search = document.getElementById("searchInput");
  if (search) {
    search.addEventListener("input", searchCars);
  }

  const language = document.getElementById("languageSelect");
  if (language) {
    language.addEventListener("change", () => {
      changeLanguage(language.value);
    });
  }
});
