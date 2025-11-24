const productList = document.getElementById('productList');
const searchInput = document.getElementById('search');
const categoryFilter = document.getElementById('categoryFilter');
const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');
const sortSelect = document.getElementById('sort');

let products = [];

// Charger les produits depuis JSON
fetch('products.json')
  .then(res => res.json())
  .then(data => {
    products = data;
    populateCategoryFilter();
    displayProducts(products);
  });

// Afficher les produits
function displayProducts(items) {
  productList.innerHTML = '';
  if (items.length === 0) {
    productList.innerHTML = '<p>Aucun produit trouvé.</p>';
    return;
  }

  items.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Catégorie: ${p.category}</p>
      <p>Prix: ${p.price} €</p>
    `;
    productList.appendChild(div);
  });
}

// Remplir le filtre par catégorie
function populateCategoryFilter() {
  const categories = [...new Set(products.map(p => p.category))];
  categories.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

// Filtrage et tri
function filterProducts() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;
  const minPrice = parseFloat(minPriceInput.value) || 0;
  const maxPrice = parseFloat(maxPriceInput.value) || Infinity;

  let filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === '' || p.category === selectedCategory;
    const matchesPrice = p.price >= minPrice && p.price <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Tri
  const sortValue = sortSelect.value;
  if (sortValue === 'name-asc') filtered.sort((a,b) => a.name.localeCompare(b.name));
  if (sortValue === 'name-desc') filtered.sort((a,b) => b.name.localeCompare(a.name));
  if (sortValue === 'price-asc') filtered.sort((a,b) => a.price - b.price);
  if (sortValue === 'price-desc') filtered.sort((a,b) => b.price - a.price);

  displayProducts(filtered);
}

// Événements
searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);
minPriceInput.addEventListener('input', filterProducts);
maxPriceInput.addEventListener('input', filterProducts);
sortSelect.addEventListener('change', filterProducts);
