// ===== APP DATA & LOGIC =====

// 1. Top 10 Brands Data
const TOP_BRANDS = [
  { id: "lego", name: "LEGO", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/LEGO_logo.svg/1024px-LEGO_logo.svg.png" },
  { id: "fisher-price", name: "Fisher-Price", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Fisher-Price_logo.svg/2560px-Fisher-Price_logo.svg.png" },
  { id: "hot-wheels", name: "Hot Wheels", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0b/Hot_Wheels_logo.svg/2560px-Hot_Wheels_logo.svg.png" },
  { id: "barbie", name: "Barbie", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8b/Barbie_logo.svg/2560px-Barbie_logo.svg.png" },
  { id: "nerf", name: "NERF", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Nerf_logo.svg/2560px-Nerf_logo.svg.png" },
  { id: "play-doh", name: "Play-Doh", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Play-Doh_logo.svg/2560px-Play-Doh_logo.svg.png" },
  { id: "mega-bloks", name: "Mega Bloks", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/9/9a/Mega_Bloks_logo.svg/2560px-Mega_Bloks_logo.svg.png" },
  { id: "transformers", name: "Transformers", logo: "https://upload.wikikipedia.org/wikipedia/commons/thumb/2/2c/Transformers_logo.svg/2560px-Transformers_logo.svg.png" },
  { id: "monopoly", name: "Monopoly", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0a/Monopoly_logo.svg/2560px-Monopoly_logo.svg.png" },
  { id: "scalextric", name: "Scalextric", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/9/93/Scalextric_logo.svg/2560px-Scalextric_logo.svg.png" }
];
// // ===== PRIMER SECTION DATA & LOGIC =====
// const TOP_BRANDS = [
//   { id: "lego", name: "LEGO", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/LEGO_logo.svg/1024px-LEGO_logo.svg.png" },
//   { id: "fisher-price", name: "Fisher-Price", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Fisher-Price_logo.svg/2560px-Fisher-Price_logo.svg.png" },
//   { id: "hot-wheels", name: "Hot Wheels", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0b/Hot_Wheels_logo.svg/2560px-Hot_Wheels_logo.svg.png" },
//   { id: "barbie", name: "Barbie", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8b/Barbie_logo.svg/2560px-Barbie_logo.svg.png" },
//   { id: "nerf", name: "NERF", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Nerf_logo.svg/2560px-Nerf_logo.svg.png" },
//   { id: "play-doh", name: "Play-Doh", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Play-Doh_logo.svg/2560px-Play-Doh_logo.svg.png" },
//   { id: "mega-bloks", name: "Mega Bloks", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/9/9a/Mega_Bloks_logo.svg/2560px-Mega_Bloks_logo.svg.png" },
//   { id: "transformers", name: "Transformers", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Transformers_logo.svg/2560px-Transformers_logo.svg.png" },
//   { id: "monopoly", name: "Monopoly", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0a/Monopoly_logo.svg/2560px-Monopoly_logo.svg.png" },
//   { id: "scalextric", name: "Scalextric", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/9/93/Scalextric_logo.svg/2560px-Scalextric_logo.svg.png" }
// ];

// function renderPrimerSection() {
//   const grid = document.getElementById('primerBrandsGrid');
//   if (!grid) return;
  
//   grid.innerHTML = TOP_BRANDS.map(brand => `
//     <div class="cat-card" onclick="filterByBrand('${brand.id}', '${brand.name}')">
//       <div class="cat-icon">
//         <img src="${brand.logo}" alt="${brand.name}">
//       </div>
//       <h3>${brand.name}</h3>
//       <p>View Collection</p>
//     </div>
//   `).join('');
// }

// 2. Products Data
var PRODUCTS;

// 3. Page Navigation Logic

// 4. Search Logic
function handleSearch(query) {
  const dropdown = document.getElementById('searchDropdown');
  query = query.trim().toLowerCase();
  
  if (!query) {
    dropdown.classList.remove('active');
    dropdown.innerHTML = '';
    return;
  }

  const results = PRODUCTS.filter(p => 
    p.title.toLowerCase().includes(query) || 
    p.brand.toLowerCase().includes(query)
  );

  if (results.length === 0) {
    dropdown.innerHTML = '<div class="search-item" style="color:#999"><div><h4>No products found</h4></div></div>';
  } else {
    dropdown.innerHTML = results.map(p => `
      <div class="search-item" onclick="filterProductsBySearch('${p.title}')">
        <img src="${p.image || p.img || 'images/cryo.avif'}" alt="${p.title}">
        <div>
          <h4>${p.title}</h4>
          <p>$${p.price} - ${p.brand}</p>
        </div>
      </div>
    `).join('');
  }
  dropdown.classList.add('active');
}

function filterProductsBySearch(searchTerm) {
  navigateTo('categories');
  document.getElementById('catTitle').innerText = 'Search Results';
  document.getElementById('catSub').innerText = `Showing results for: ${searchTerm}`;
  
  const term = searchTerm.toLowerCase();
  const filtered = PRODUCTS.filter(p => 
    p.title.toLowerCase().includes(term) || 
    p.brand.toLowerCase().includes(term)
  );
  
  renderProducts(filtered);
  document.getElementById('searchDropdown').classList.remove('active');
  document.getElementById('searchInput').value = '';
}

// 5. Primer Section Rendering (Top 10 Brands)
function renderPrimerSection() {
  const grid = document.getElementById('primerBrandsGrid');
  if (!grid) return;
  grid.innerHTML = TOP_BRANDS.map(brand => `
    <div class="primer-brand-card" onclick="filterByBrand('${brand.id}', '${brand.name}')">
      <img src="${brand.logo}" alt="${brand.name} Logo" onerror="this.src='https://via.placeholder.com/150x50?text=${brand.name}'">
      <h4>${brand.name}</h4>
    </div>
  `).join('');
}

// 6. Brand Filtering Logic
function renderBrandFilters() {
  const container = document.getElementById('brandFilters');
  if (!container) return;
  container.innerHTML = `<span class="filter-chip active" onclick="filterByBrand('all', 'All')">All Brands</span>` + 
  TOP_BRANDS.map(b => `<span class="filter-chip" onclick="filterByBrand('${b.id}', '${b.name}')">${b.name}</span>`).join('');
}

// 7. Render Products in Grid
function renderProducts(items) {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;
  
  if (items.length === 0) {
    grid.innerHTML = '<p style="text-align:center; color:var(--text-muted); grid-column: 1/-1;">No products found in this category.</p>';
    return;
  }

  grid.innerHTML = items.map(p => {
    const title = p.title || p.name || 'Product';
    const image = escapeHtml(p.image || p.img || 'images/cryo.avif');
    const productNameJs = escapeJsString(`${title} added to cart!`);
    const productNameHtml = escapeHtml(title);
    const productBrandHtml = escapeHtml(p.brand);
    return `
    <div class="product-card fade-in">
      <img src="${image}" alt="${productNameHtml}">
      <div class="product-card-body">
        <h3 style="margin:0 0 8px 0;font-size:16px;color:#fff;">${productNameHtml}</h3>
        <p style="margin:0 0 12px 0;color:var(--text-muted);font-size:14px;text-transform:capitalize;">${productBrandHtml}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-weight:700;color:var(--secondary);font-size:18px;">$${p.price}</span>
          <button class="btn btn-primary" style="padding:8px 12px;font-size:12px;" onclick="showToast('${productNameJs}','success')">Add to Cart</button>
        </div>
      </div>
    </div>
  `}).join('');
}

// 8. Render Shop Page
function renderShopPage() {
  // Delegate shop rendering to the toys renderer so shop uses the same dataset
  // and honors category / search filters.
  renderToys();
}

// Close search dropdown when clicking outside
document.addEventListener('click', function(e) {
  if (!e.target.closest('.nav-search')) {
    document.getElementById('searchDropdown').classList.remove('active');
  }
});

function initializeCategoryDropdowns() {
  const dropdowns = Array.from(document.querySelectorAll('.nav-cat-dropdown'));
  if (!dropdowns.length) return;

  const closeAllDropdowns = () => {
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove('open');
      const trigger = dropdown.querySelector('a');
      if (trigger) {
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  };

  document.addEventListener('click', event => {
    if (!event.target.closest('.nav-cat-dropdown')) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('focusin', event => {
    if (!event.target.closest('.nav-cat-dropdown')) {
      closeAllDropdowns();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' || event.key === 'Esc') {
      dropdowns.forEach(dropdown => {
        if (dropdown.classList.contains('open')) {
          const trigger = dropdown.querySelector('a');
          dropdown.classList.remove('open');
          if (trigger) {
            trigger.setAttribute('aria-expanded', 'false');
            trigger.focus();
          }
        }
      });
    }
  });

  dropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector('a');
    const menu = dropdown.querySelector('.nav-cat-menu');
    if (!trigger || !menu) return;

    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');

    const menuLinks = Array.from(menu.querySelectorAll('a'));

    const openMenu = () => {
      closeAllDropdowns();
      dropdown.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    };

    const closeMenu = () => {
      dropdown.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    };

    trigger.addEventListener('click', event => {
      const isOpen = dropdown.classList.contains('open');
      if (!isOpen) {
        event.preventDefault();
        event.stopImmediatePropagation();
        openMenu();
        if (menuLinks[0]) {
          menuLinks[0].focus();
        }
      } else {
        closeMenu();
      }
    });

    trigger.addEventListener('keydown', event => {
      const key = event.key;
      if (key === 'ArrowDown' || key === 'Down') {
        event.preventDefault();
        if (!dropdown.classList.contains('open')) {
          openMenu();
        }
        if (menuLinks[0]) {
          menuLinks[0].focus();
        }
      } else if (key === 'ArrowUp' || key === 'Up') {
        event.preventDefault();
        if (!dropdown.classList.contains('open')) {
          openMenu();
        }
        if (menuLinks[menuLinks.length - 1]) {
          menuLinks[menuLinks.length - 1].focus();
        }
      } else if (key === 'Enter' || key === ' ') {
        if (!dropdown.classList.contains('open')) {
          event.preventDefault();
          openMenu();
          if (menuLinks[0]) {
            menuLinks[0].focus();
          }
        }
      }
    });

    menuLinks.forEach((link, index) => {
      link.addEventListener('keydown', event => {
        const key = event.key;
        if (key === 'ArrowDown' || key === 'Down') {
          event.preventDefault();
          const next = menuLinks[index + 1] || menuLinks[0];
          next.focus();
        } else if (key === 'ArrowUp' || key === 'Up') {
          event.preventDefault();
          const prev = menuLinks[index - 1] || menuLinks[menuLinks.length - 1];
          prev.focus();
        } else if (key === 'Escape' || key === 'Esc') {
          event.preventDefault();
          closeMenu();
          trigger.focus();
        }
      });

      link.addEventListener('click', () => {
        closeMenu();
      });
    });
  });
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  renderPrimerSection();
  renderBrandFilters();
  renderShopPage();
  initializeCategoryDropdowns();

  if (window.location.pathname.toLowerCase().endsWith('categories.html')) {
    renderProducts(PRODUCTS);
    syncCategoryFiltersFromUrl();
  } else {
    renderProducts(PRODUCTS);
    renderCategoryProducts();
  }
  
  // Hide loader after 2s (simulating load)
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }
  }, 2000);
});
/* ===== DATA ===== */
const toys = [
  {id:1,title:'Nova Builder Bot',cat:'Action Figures',category:'Action Figures',brand:'LEGO',price:129,oldPrice:179,rating:4.8,reviews:224,discount:28,stock:14,image:'images/Nova Builder Bot.jfif',description:'A collectible action figure with smart articulation and premium finish.',featured:true,newArrival:false,bestseller:true},
  {id:2,title:'Galaxy Ranger',cat:'Action Figures',category:'Action Figures',brand:'Hasbro',price:89,oldPrice:119,rating:4.7,reviews:186,discount:25,stock:19,image:'images/Galaxy Ranger.jfif',description:'Adventure-ready figure with interchangeable accessories and light-up armor.',featured:true,newArrival:true,bestseller:false},
  {id:3,title:'Robo-Mech Warrior',cat:'Action Figures',category:'Action Figures',brand:'Mattel',price:95,oldPrice:135,rating:4.6,reviews:152,discount:29,stock:11,image:'images/Robo-Mech Warrior.jfif',description:'A bold mech-inspired warrior with poseable limbs and cinematic detailing.',featured:false,newArrival:false,bestseller:true},
  {id:4,title:'Star Scout Squad',cat:'Action Figures',category:'Action Figures',brand:'Spin Master',price:74,oldPrice:99,rating:4.5,reviews:138,discount:25,stock:22,image:'images/Star Scout Squad.jfif',description:'Perfect for imaginative play and rapid hero-based story creation.',featured:false,newArrival:true,bestseller:false},
  {id:5,title:'Cosmic Commander',cat:'Action Figures',category:'Action Figures',brand:'Playmobil',price:109,oldPrice:149,rating:4.9,reviews:211,discount:27,stock:9,image:'images/Cosmic Commander.jfif',description:'Command your own space mission with cinematic accessories and premium design.',featured:true,newArrival:false,bestseller:true},
  {id:6,title:'Lunar Recon Drone',cat:'Action Figures',category:'Action Figures',brand:'Nerf',price:84,oldPrice:114,rating:4.4,reviews:97,discount:26,stock:16,image:'images/Lunar Recon Drone.jfif',description:'An action-ready companion with durable build and easy-to-grip features.',featured:false,newArrival:false,bestseller:false},
  {id:7,title:'Orbit Explorer',cat:'Action Figures',category:'Action Figures',brand:'Hot Wheels',price:69,oldPrice:89,rating:4.3,reviews:88,discount:22,stock:18,image:'images/Orbit Explorer.jpg',description:'A fast-paced action hero designed for storytelling and display.',featured:false,newArrival:true,bestseller:false},
  {id:8,title:'Princess Rocket',cat:'Action Figures',category:'Action Figures',brand:'Barbie',price:81,oldPrice:109,rating:4.8,reviews:173,discount:26,stock:15,image:'images/Princess Rocket.jfif',description:'Bright and elegant figure crafted for imaginative outer-space adventures.',featured:true,newArrival:false,bestseller:true},
  {id:9,title:'Eco Lab Kit',cat:'Educational',category:'Educational',brand:'LEGO',price:118,oldPrice:158,rating:4.9,reviews:198,discount:25,stock:13,image:'images/Eco Lab Kit.jfif',description:'An educational building and science toy that encourages experimentation.',featured:true,newArrival:false,bestseller:true},
  {id:10,title:'Cryo-Lack Capsules',cat:'Educational',category:'Educational',brand:'Ravensburger',price:120,oldPrice:180,rating:4.8,reviews:124,discount:33,stock:12,image:'images/Cryo-Lack Capsules.jfif',description:'A tactile educational toy blending logic play and creative discovery.',featured:true,newArrival:true,bestseller:false},
  {id:11,title:'Wonder Lab Set',cat:'Educational',category:'Educational',brand:'Melissa & Doug',price:97,oldPrice:127,rating:4.7,reviews:143,discount:24,stock:17,image:'images/Wonder Lab Set.jfif',description:'Hands-on learning set with puzzles, textures, and cause-and-effect play.',featured:false,newArrival:false,bestseller:true},
  {id:12,title:'Future Thinker Kit',cat:'Educational',category:'Educational',brand:'Fisher-Price',price:88,oldPrice:118,rating:4.6,reviews:132,discount:25,stock:20,image:'images/Future Thinker Kit.jpg',description:'Build language, memory, and STEM confidence through playful sequences.',featured:false,newArrival:true,bestseller:false},
  {id:13,title:'Mini Science Lab',cat:'Educational',category:'Educational',brand:'Mattel',price:102,oldPrice:142,rating:4.8,reviews:169,discount:28,stock:14,image:'images/Mini Science Lab.jfif',description:'Introduce core science principles with safe, colorful experiments.',featured:true,newArrival:false,bestseller:true},
  {id:14,title:'Story Spark Box',cat:'Educational',category:'Educational',brand:'Hasbro',price:76,oldPrice:96,rating:4.5,reviews:111,discount:21,stock:21,image:'images/Story Spark Box.jpg',description:'Interactive learning set that encourages reading, creativity, and conversations.',featured:false,newArrival:false,bestseller:false},
  {id:15,title:'Logic Quest Cube',cat:'Educational',category:'Educational',brand:'Playmobil',price:92,oldPrice:122,rating:4.7,reviews:148,discount:25,stock:16,image:'images/Logic Quest Cube.jfif',description:'A problem-solving toy with premium tactile pieces and bright color coding.',featured:true,newArrival:true,bestseller:false},
  {id:16,title:'Smart Shapes Studio',cat:'Educational',category:'Educational',brand:'Spin Master',price:83,oldPrice:103,rating:4.4,reviews:104,discount:19,stock:18,image:'images/Smart Shapes Studio.jfif',description:'A creative educational toy that blends fine motor practice with storytelling.',featured:false,newArrival:false,bestseller:false},
  {id:17,title:'Planet Puzzle Pack',cat:'Educational',category:'Educational',brand:'Ravensburger',price:67,oldPrice:87,rating:4.6,reviews:121,discount:23,stock:24,image:'images/Planet Puzzle Pack.jfif',description:'A curated learning puzzle kit focused on planet science and discovery.',featured:false,newArrival:true,bestseller:false},
  {id:18,title:'Bright Brain Builder',cat:'Educational',category:'Educational',brand:'LEGO',price:111,oldPrice:151,rating:4.8,reviews:167,discount:26,stock:10,image:'images/Bright Brain Builder.jpg',description:'A constructive learning toy that develops planning and memory skills.',featured:true,newArrival:false,bestseller:true},
  {id:19,title:'Galactic Building Set',cat:'Building Sets',category:'Building Sets',brand:'LEGO',price:85,oldPrice:115,rating:4.9,reviews:89,discount:26,stock:12,image:'images/Galactic Building Set.jpg',description:'A modular building experience with futuristic towers and detailed pieces.',featured:true,newArrival:false,bestseller:true},
  {id:20,title:'Mega City Blocks',cat:'Building Sets',category:'Building Sets',brand:'Playmobil',price:99,oldPrice:139,rating:4.7,reviews:176,discount:29,stock:9,image:'images/Mega City Blocks.jfif',description:'Execute your own city planning challenge with premium connectors and themed pieces.',featured:true,newArrival:true,bestseller:false},
  {id:21,title:'Skyline Constructor',cat:'Building Sets',category:'Building Sets',brand:'Spin Master',price:77,oldPrice:107,rating:4.6,reviews:132,discount:28,stock:15,image:'images/Skyline Constructor.jfif',description:'Create imaginative architectural structures with a smooth, durable build.',featured:false,newArrival:false,bestseller:true},
  {id:22,title:'Timber Tunnel Pack',cat:'Building Sets',category:'Building Sets',brand:'Melissa & Doug',price:71,oldPrice:91,rating:4.5,reviews:125,discount:22,stock:19,image:'images/Timber Tunnel Pack.jfif',description:'Build pathways and imaginative scenes with realistic wood-tone pieces.',featured:false,newArrival:true,bestseller:false},
  {id:23,title:'Quantum Bridge Lab',cat:'Building Sets',category:'Building Sets',brand:'Ravensburger',price:108,oldPrice:148,rating:4.8,reviews:154,discount:27,stock:11,image:'images/Quantum Bridge Lab.jpg',description:'Engineering-inspired construction set with balanced challenges and vibrant parts.',featured:true,newArrival:false,bestseller:true},
  {id:24,title:'Crown Castle Craft',cat:'Building Sets',category:'Building Sets',brand:'Hasbro',price:68,oldPrice:88,rating:4.4,reviews:94,discount:23,stock:23,image:'images/Crown Castle Craft.jfif',description:'Create fantasy castles and towers with sturdy, easy-to-connect bricks.',featured:false,newArrival:false,bestseller:false},
  {id:25,title:'Adventure Trail Builder',cat:'Building Sets',category:'Building Sets',brand:'LEGO',price:124,oldPrice:164,rating:4.9,reviews:209,discount:24,stock:8,image:'images/Adventure Trail Builder.jfif',description:'A dynamic construction set for roads, ramps, and interactive storytelling.',featured:true,newArrival:true,bestseller:true},
  {id:26,title:'Mini Metro Blocks',cat:'Building Sets',category:'Building Sets',brand:'Mattel',price:64,oldPrice:84,rating:4.3,reviews:87,discount:24,stock:20,image:'images/Mini Metro Blocks.jfif',description:'A compact building set for quick creations and easy storage.',featured:false,newArrival:false,bestseller:false},
  {id:27,title:'Harbor Haven Set',cat:'Building Sets',category:'Building Sets',brand:'Fisher-Price',price:72,oldPrice:102,rating:4.6,reviews:119,discount:29,stock:17,image:'images/Harbor Haven Set.jpg',description:'Create a complete harbor and playground with resilient play pieces.',featured:false,newArrival:true,bestseller:false},
  {id:28,title:'STEM Discovery Kit',cat:'STEM Kits',category:'STEM Kits',brand:'Mattel',price:95,oldPrice:125,rating:5.0,reviews:42,discount:24,stock:10,image:'images/STEM Discovery Kit.jpg',description:'Great for beginners exploring circuits, motion, and engineering.',featured:true,newArrival:false,bestseller:true},
  {id:29,title:'Circuit Quest Lab',cat:'STEM Kits',category:'STEM Kits',brand:'LEGO',price:132,oldPrice:172,rating:4.9,reviews:183,discount:23,stock:9,image:'images/Circuit Quest Lab.jfif',description:'An interactive engineering kit focused on electronics and problem solving.',featured:true,newArrival:true,bestseller:true},
  {id:30,title:'Bio Explorer Box',cat:'STEM Kits',category:'STEM Kits',brand:'Ravensburger',price:116,oldPrice:156,rating:4.8,reviews:157,discount:26,stock:11,image:'images/Bio Explorer Box.jpg',description:'Analyze, observe, and experiment with a full science and biology set.',featured:true,newArrival:false,bestseller:true},
  {id:31,title:'Rocket Launch Lab',cat:'STEM Kits',category:'STEM Kits',brand:'Playmobil',price:104,oldPrice:144,rating:4.7,reviews:136,discount:28,stock:13,image:'images/Rocket Launch Lab.webp',description:'Launch miniature rockets and explore real science concepts with ease.',featured:false,newArrival:true,bestseller:false},
  {id:32,title:'Geo Globe Genius',cat:'STEM Kits',category:'STEM Kits',brand:'Spin Master',price:87,oldPrice:117,rating:4.6,reviews:128,discount:26,stock:16,image:'images/Geo Globe Genius.jfif',description:'Explore geology, weather, and mapping through hands-on activities.',featured:false,newArrival:false,bestseller:false},
  {id:33,title:'Chemistry Spark Set',cat:'STEM Kits',category:'STEM Kits',brand:'Hasbro',price:91,oldPrice:121,rating:4.5,reviews:109,discount:25,stock:15,image:'images/Chemistry Spark Set.avif',description:'A safe starter chemistry kit with colorful experiments and support cards.',featured:false,newArrival:true,bestseller:false},
  {id:34,title:'Robot Coding Kit',cat:'STEM Kits',category:'STEM Kits',brand:'Fisher-Price',price:128,oldPrice:168,rating:4.9,reviews:194,discount:24,stock:8,image:'images/Robot Coding Kit.jpg',description:'Easy-to-code robotics toy for beginners exploring automation and logic.',featured:true,newArrival:false,bestseller:true},
  {id:35,title:'Nano Builder Lab',cat:'STEM Kits',category:'STEM Kits',brand:'Melissa & Doug',price:79,oldPrice:99,rating:4.4,reviews:103,discount:20,stock:18,image:'images/Nano Builder Lab.jfif',description:'A compact lab for engineering challenges and mechanical curiosity.',featured:false,newArrival:false,bestseller:false},
  {id:36,title:'Astro Energy Kit',cat:'STEM Kits',category:'STEM Kits',brand:'LEGO',price:122,oldPrice:162,rating:4.8,reviews:172,discount:25,stock:7,image:'images/Astro Energy Kit.jfif',description:'Combine building and energy concepts through a futuristic STEM challenge.',featured:true,newArrival:true,bestseller:true},
  {id:37,title:'Cosmic Board Game',cat:'Board Games',category:'Board Games',brand:'Hasbro',price:45,oldPrice:65,rating:4.5,reviews:203,discount:31,stock:27,image:'images/Cosmic Board Game.jfif',description:'A cooperative strategy board game with quick rounds and colorful components.',featured:false,newArrival:false,bestseller:true},
  {id:38,title:'Quest of the Ages',cat:'Board Games',category:'Board Games',brand:'Ravensburger',price:54,oldPrice:74,rating:4.7,reviews:161,discount:27,stock:24,image:'images/Quest of the Ages.jfif',description:'Family-friendly strategy game with rich themes and clever turn-based play.',featured:true,newArrival:true,bestseller:false},
  {id:39,title:'Puzzle Parade',cat:'Board Games',category:'Board Games',brand:'Mattel',price:39,oldPrice:59,rating:4.3,reviews:95,discount:34,stock:30,image:'images/Puzzle Parade.jfif',description:'Bright and fast-moving board game made for family game nights.',featured:false,newArrival:false,bestseller:false},
  {id:40,title:'Skyline Challenge',cat:'Board Games',category:'Board Games',brand:'Playmobil',price:48,oldPrice:68,rating:4.6,reviews:117,discount:29,stock:25,image:'images/Skyline Challenge.jfif',description:'A tactical game that rewards teamwork, timing, and smart planning.',featured:false,newArrival:true,bestseller:false},
  {id:41,title:'Galaxy Traders',cat:'Board Games',category:'Board Games',brand:'Spin Master',price:57,oldPrice:77,rating:4.8,reviews:144,discount:26,stock:22,image:'images/Galaxy Traders.jpg',description:'A beginner-friendly strategy board game with fun economy goals.',featured:true,newArrival:false,bestseller:true},
  {id:42,title:'Adventure Island',cat:'Board Games',category:'Board Games',brand:'Melissa & Doug',price:42,oldPrice:62,rating:4.4,reviews:103,discount:32,stock:28,image:'images/Adventure Island.webp',description:'A lively game filled with exploration, challenges, and bright visuals.',featured:false,newArrival:false,bestseller:false},
  {id:43,title:'Treasure Trail',cat:'Board Games',category:'Board Games',brand:'Hasbro',price:51,oldPrice:71,rating:4.7,reviews:133,discount:28,stock:23,image:'images/Treasure Trail.jfif',description:'A treasure-hunt board game for both kids and adults alike.',featured:true,newArrival:true,bestseller:false},
  {id:44,title:'Color Quest',cat:'Board Games',category:'Board Games',brand:'LEGO',price:46,oldPrice:66,rating:4.5,reviews:110,discount:30,stock:26,image:'images/Color Quest.webp',description:'A colorful experience game that blends memory and strategy.',featured:false,newArrival:false,bestseller:false},
  {id:45,title:'Aero-Volt Drone',cat:'Remote Control',category:'Remote Control',brand:'Nerf',price:150,oldPrice:200,rating:4.6,reviews:78,discount:25,stock:10,image:'images/Aero-Volt Drone.webp',description:'A stable remote-control drone with fun flight modes and easy handling.',featured:true,newArrival:false,bestseller:true},
  {id:46,title:'Turbo Rover X',cat:'Remote Control',category:'Remote Control',brand:'Hot Wheels',price:134,oldPrice:174,rating:4.7,reviews:126,discount:23,stock:9,image:'images/Turbo Rover X.jpg',description:'A high-speed RC vehicle engineered for sharp turns and smooth control.',featured:true,newArrival:true,bestseller:false},
  {id:47,title:'Skyline Racer',cat:'Remote Control',category:'Remote Control',brand:'Mattel',price:118,oldPrice:158,rating:4.5,reviews:111,discount:25,stock:12,image:'images/Skyline Racer.jfif',description:'A compact RC car with strong grip, stylish finish, and responsive steering.',featured:false,newArrival:false,bestseller:true},
  {id:48,title:'Storm Glide Jet',cat:'Remote Control',category:'Remote Control',brand:'Spin Master',price:142,oldPrice:182,rating:4.8,reviews:163,discount:22,stock:8,image:'images/Storm Glide Jet.webp',description:'A durable flyer designed for indoor and outdoor fun with smart controls.',featured:true,newArrival:false,bestseller:true},
  {id:49,title:'Mini Drift Kart',cat:'Remote Control',category:'Remote Control',brand:'LEGO',price:98,oldPrice:138,rating:4.4,reviews:92,discount:29,stock:14,image:'images/Mini Drift Kart.jpg',description:'A compact drift racer that is easy to steer and great for quick races.',featured:false,newArrival:true,bestseller:false},
  {id:50,title:'Power Pulse Boat',cat:'Remote Control',category:'Remote Control',brand:'Hasbro',price:126,oldPrice:166,rating:4.6,reviews:117,discount:24,stock:11,image:'images/Power Pulse Boat.jfif',description:'A splash-ready RC boat that is fun on pools, ponds, and bathtubs.',featured:false,newArrival:false,bestseller:false},
  {id:51,title:'Glide Pro Helicopter',cat:'Remote Control',category:'Remote Control',brand:'Playmobil',price:139,oldPrice:179,rating:4.8,reviews:149,discount:22,stock:7,image:'images/Glide Pro Helicopter.webp',description:'A stable helicopter with smooth flight and premium finish details.',featured:true,newArrival:true,bestseller:true},
  {id:52,title:'Volt Monster Truck',cat:'Remote Control',category:'Remote Control',brand:'Fisher-Price',price:111,oldPrice:151,rating:4.5,reviews:101,discount:27,stock:13,image:'images/Volt Monster Truck.avif',description:'A rugged RC truck built for rough terrain and exciting stunts.',featured:false,newArrival:false,bestseller:false},
  {id:53,title:'Art Studio Deluxe',cat:'Arts & Crafts',category:'Arts & Crafts',brand:'Melissa & Doug',price:55,oldPrice:75,rating:4.9,reviews:67,discount:27,stock:20,image:'images/Art Studio Deluxe.avif',description:'A full art station for painting, crafting, and creative projects.',featured:true,newArrival:false,bestseller:true},
  {id:54,title:'Craft Bloom Box',cat:'Arts & Crafts',category:'Arts & Crafts',brand:'Barbie',price:48,oldPrice:68,rating:4.6,reviews:109,discount:29,stock:22,image:'images/Craft Bloom Box.avif',description:'A colorful craft kit designed for collage, design, and imaginative play.',featured:false,newArrival:true,bestseller:false},
  {id:55,title:'Color Splash Studio',cat:'Arts & Crafts',category:'Arts & Crafts',brand:'Ravensburger',price:62,oldPrice:82,rating:4.7,reviews:124,discount:24,stock:18,image:'images/Color Splash Studio.jpg',description:'Everything needed for drawing, painting, and story-based art play.',featured:true,newArrival:false,bestseller:true},
  {id:56,title:'Clay Magic Lab',cat:'Arts & Crafts',category:'Arts & Crafts',brand:'Hasbro',price:58,oldPrice:78,rating:4.5,reviews:96,discount:26,stock:21,image:'images/Clay Magic Lab.webp',description:'A sculpting kit with bright clay, molds, and creative build ideas.',featured:false,newArrival:false,bestseller:false},
  {id:57,title:'Design Maker Set',cat:'Arts & Crafts',category:'Arts & Crafts',brand:'Spin Master',price:66,oldPrice:86,rating:4.8,reviews:147,discount:23,stock:17,image:'images/Design Maker Set.jpg',description:'A creative toolkit for projects, crafting, and personalized gifts.',featured:true,newArrival:true,bestseller:true},
  {id:58,title:'Glow Paper Studio',cat:'Arts & Crafts',category:'Arts & Crafts',brand:'LEGO',price:51,oldPrice:71,rating:4.4,reviews:88,discount:28,stock:23,image:'images/Glow Paper Studio.jfif',description:'An artsy starter kit full of vibrant materials and decorative fun.',featured:false,newArrival:false,bestseller:false},
  {id:59,title:'Doodle Dream Box',cat:'Arts & Crafts',category:'Arts & Crafts',brand:'Mattel',price:43,oldPrice:63,rating:4.3,reviews:79,discount:32,stock:26,image:'images/Doodle Dream Box.webp',description:'A lightweight craft experience made for sketching, decorating, and sharing.',featured:false,newArrival:true,bestseller:false},
  {id:60,title:'Maker\'s Palette',cat:'Arts & Crafts',category:'Arts & Crafts',brand:'Playmobil',price:69,oldPrice:89,rating:4.7,reviews:135,discount:22,stock:19,image:'images/Maker\'s Palette.jfif',description:'A premium artistic kit with color combinations and creative templates.',featured:true,newArrival:false,bestseller:true},
  {id:61,title:'Outdoor Adventure Pack',cat:'Outdoor Play',category:'Outdoor Play',brand:'Fisher-Price',price:70,oldPrice:90,rating:4.7,reviews:91,discount:22,stock:24,image:'images/Outdoor Adventure Pack.jpg',description:'A ready-to-play outdoor bundle for active exploration and movement.',featured:true,newArrival:false,bestseller:true},
  {id:62,title:'Trail Blazer Kit',cat:'Outdoor Play',category:'Outdoor Play',brand:'Hot Wheels',price:84,oldPrice:104,rating:4.6,reviews:118,discount:19,stock:19,image:'images/Trail Blazer Kit.jpg',description:'A rugged pack for obstacle play, backyard adventures, and exercise.',featured:false,newArrival:true,bestseller:false},
  {id:63,title:'Park Play Set',cat:'Outdoor Play',category:'Outdoor Play',brand:'Melissa & Doug',price:93,oldPrice:113,rating:4.8,reviews:142,discount:18,stock:16,image:'images/Park Play Set.jfif',description:'Create dynamic outdoor play with active, durable equipment and accessories.',featured:true,newArrival:false,bestseller:true},
  {id:64,title:'Sunny Sports Pack',cat:'Outdoor Play',category:'Outdoor Play',brand:'Hasbro',price:56,oldPrice:76,rating:4.4,reviews:86,discount:26,stock:20,image:'images/Sunny Sports Pack.jpg',description:'A bright outdoor play collection for active fun in parks and backyards.',featured:false,newArrival:false,bestseller:false},
  {id:65,title:'Adventure Rope Club',cat:'Outdoor Play',category:'Outdoor Play',brand:'Spin Master',price:49,oldPrice:69,rating:4.5,reviews:92,discount:29,stock:25,image:'images/Adventure Rope Club.jfif',description:'Encourage movement, balance, and coordination with easy-to-use ropes.',featured:false,newArrival:true,bestseller:false},
  {id:66,title:'Camp Quest Set',cat:'Outdoor Play',category:'Outdoor Play',brand:'LEGO',price:88,oldPrice:108,rating:4.7,reviews:131,discount:19,stock:15,image:'images/Camp Quest Set.jpg',description:'A compact set for imaginative outdoor camps and expedition themes.',featured:true,newArrival:false,bestseller:true},
  {id:67,title:'Backyard Explorer',cat:'Outdoor Play',category:'Outdoor Play',brand:'Mattel',price:74,oldPrice:94,rating:4.6,reviews:109,discount:21,stock:18,image:'images/Backyard Explorer.jpg',description:'A versatile play pack built for movement, exploration, and safe outdoor action.',featured:false,newArrival:false,bestseller:false},
  {id:68,title:'Balancing Beam Duo',cat:'Outdoor Play',category:'Outdoor Play',brand:'Playmobil',price:64,oldPrice:84,rating:4.3,reviews:81,discount:24,stock:22,image:'images/Balancing Beam Duo.webp',description:'Encourage coordination and confidence with this compact outdoor challenge set.',featured:false,newArrival:true,bestseller:false},
  {id:69,title:'Sky Sprint Flyer',cat:'Outdoor Play',category:'Outdoor Play',brand:'Nerf',price:79,oldPrice:99,rating:4.8,reviews:153,discount:20,stock:17,image:'images/Sky Sprint Flyer.jpg',description:'A lightweight outdoor flyer designed for active play and fun competition.',featured:true,newArrival:false,bestseller:true},
  {id:70,title:'Pioneer Play Pack',cat:'Outdoor Play',category:'Outdoor Play',brand:'Ravensburger',price:61,oldPrice:81,rating:4.5,reviews:98,discount:25,stock:21,image:'images/Pioneer Play Pack.jpg',description:'A lively outdoor collection for discovery, teamwork, and active play.',featured:false,newArrival:false,bestseller:false}
];

// Single source of truth for product data: toys is the master dataset.
// Both PRODUCTS and toys are kept available for legacy consumers and point to the same array.
if (typeof window !== 'undefined') {
  window.PRODUCTS = toys;
  window.toys = toys;
}
PRODUCTS = toys;

/* ===== LOADER ===== */
let loaderProgress = 0;
let loaderInterval = null;
let loaderFinished = false;

function finishLoader() {
  if (loaderFinished) return;
  loaderFinished = true;

  const loader = document.getElementById('loader');
  const loaderPercent = document.getElementById('loaderPercent');
  const loaderBar = document.getElementById('loaderBar');

  if (loaderPercent) loaderPercent.textContent = '100%';
  if (loaderBar) loaderBar.style.width = '100%';
  if (loader) loader.classList.add('hidden');
  if (typeof initAnimations === 'function') {
    initAnimations();
  }
}

function startLoader() {
  const loaderPercent = document.getElementById('loaderPercent');
  const loaderBar = document.getElementById('loaderBar');

  if (!loaderPercent || !loaderBar) {
    finishLoader();
    return;
  }

  loaderInterval = setInterval(() => {
    loaderProgress += Math.random() * 10 + 4;
    if (loaderProgress >= 100) {
      loaderProgress = 100;
      if (loaderInterval) clearInterval(loaderInterval);
      loaderPercent.textContent = '100%';
      loaderBar.style.width = '100%';
      setTimeout(finishLoader, 250);
    } else {
      loaderPercent.textContent = Math.floor(loaderProgress) + '%';
      loaderBar.style.width = loaderProgress + '%';
    }
  }, 180);
}

window.addEventListener('load', () => {
  if (loaderInterval) clearInterval(loaderInterval);
  setTimeout(finishLoader, 250);
});

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(finishLoader, 300);
});

startLoader();

/* ===== STAR CANVAS ===== */
const canvas = document.getElementById('starCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let stars = [];

function initStars() {
  if (!canvas || !ctx) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = [];
  const count = Math.min(200, Math.floor(canvas.width * canvas.height / 8000));
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      speed: Math.random() * 0.3 + 0.05,
      twinkle: Math.random() * Math.PI * 2,
      color: Math.random() > 0.8 ? '#00D9FF' : Math.random() > 0.7 ? '#A855F7' : '#ffffff'
    });
  }
}

function drawStars() {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    s.twinkle += 0.02;
    s.y += s.speed;
    if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
    const opacity = 0.4 + Math.sin(s.twinkle) * 0.4;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = s.color;
    ctx.globalAlpha = opacity;
    ctx.fill();
    if (s.r > 1) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 3, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.globalAlpha = opacity * 0.1;
      ctx.fill();
    }
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawStars);
}

if (canvas && ctx) {
  initStars();
  drawStars();
  window.addEventListener('resize', initStars);
}

/* ===== PAGE ROUTER ===== */
let currentShopCategory = sessionStorage.getItem('toynovaCategory') || 'All';
let currentSearchQuery = sessionStorage.getItem('toynovaSearchQuery') || '';
let currentCategoryFilter = sessionStorage.getItem('toynovaCategoryFilter') || 'All';
let currentBrandFilter = sessionStorage.getItem('toynovaBrandFilter') || 'All';
let cart = JSON.parse(localStorage.getItem('toynovaCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('toynovaWishlist')) || [];

function setShopCategory(category) {
  currentShopCategory = category || 'All';
  sessionStorage.setItem('toynovaCategory', currentShopCategory);
  document.querySelectorAll('.shop-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-category') === currentShopCategory);
  });
  renderToys();
}

function setSearchQuery(query) {
  currentSearchQuery = query.trim();
  sessionStorage.setItem('toynovaSearchQuery', currentSearchQuery);
  renderToys();
}

function updateSearchResults(query) {
  const dropdown = document.getElementById('searchDropdown');
  if (!dropdown) return;
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    dropdown.innerHTML = '';
    dropdown.classList.remove('active');
    return;
  }
  const results = toys.filter(toy => {
    const category = toy.cat || toy.category || '';
    const haystack = `${toy.title} ${category}`.toLowerCase();
    return haystack.includes(normalized);
  }).slice(0, 6);
  if (!results.length) {
    dropdown.innerHTML = '<div class="search-item" style="color:var(--text-muted)"><div><h4>No products found</h4></div></div>';
  } else {
    dropdown.innerHTML = results.map(toy => {
      const toyTitleJs = escapeJsString(toy.title);
      const toyTitleHtml = escapeHtml(toy.title);
      const toyCategoryHtml = escapeHtml(toy.cat || toy.category || 'Toy');
      const toyImg = escapeHtml(getToyImage(toy));
      return `
      <button class="search-item" type="button" onclick="selectSearchResult('${toyTitleJs}')">
        <img src="${toyImg}" alt="${toyTitleHtml}">
        <div>
          <h4>${toyTitleHtml}</h4>
          <p>PKR ${(toy.price * 278).toLocaleString()} · ${toyCategoryHtml}</p>
        </div>
      </button>
    `}).join('');
  }
  dropdown.classList.add('active');
}

function selectSearchResult(title) {
  const input = document.querySelector('.nav-search-input');
  if (input) input.value = title;
  setSearchQuery(title);
  navigateTo('shop');
  const dropdown = document.getElementById('searchDropdown');
  if (dropdown) dropdown.classList.remove('active');
}

function getVisibleToys() {
  let visible = toys;
  if (currentShopCategory !== 'All') {
    visible = visible.filter(toy => toy.cat === currentShopCategory);
  }
  if (currentSearchQuery) {
    const query = currentSearchQuery.toLowerCase();
    visible = visible.filter(toy => `${toy.title} ${toy.cat}`.toLowerCase().includes(query));
  }
  return visible;
}

function getToyImage(toy) {
  return toy.image || toy.img || 'images/cryo.avif';
}

function normalizeValue(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ');
}

function getCategoryAliases(value) {
  const normalized = normalizeValue(value);
  const aliases = new Set([normalized]);

  switch (normalized) {
    case 'educational':
    case 'educational toys':
      aliases.add('educational');
      aliases.add('educational toys');
      break;
    case 'action figure':
    case 'action figures':
      aliases.add('action figure');
      aliases.add('action figures');
      break;
    case 'board game':
    case 'board games':
      aliases.add('board game');
      aliases.add('board games');
      break;
    case 'remote control':
    case 'remote controlled':
      aliases.add('remote control');
      aliases.add('remote controlled');
      break;
    default:
      break;
  }

  return Array.from(aliases);
}

function matchesCategorySelection(toy, selectedCategory) {
  console.log('MATCH FUNCTION:', toy, typeof toy);

  if (!toy || typeof toy !== 'object') {
    console.error('Invalid parameter passed to matchesCategorySelection:', toy);
    return false;
  }

  console.log(
    'Available Categories:',
    [...new Set(toys.map(t => t.category || t.cat || t.type))]
  );

  if (!selectedCategory || normalizeValue(selectedCategory) === 'all') {
    return true;
  }

  const productCategory = toy.category || toy.cat || '';
  console.log('Filtering:', toy.name, productCategory);

  return normalizeValue(productCategory) === normalizeValue(selectedCategory);
}

function clearCategoryFilters() {
  currentCategoryFilter = 'All';
  currentBrandFilter = 'All';
  sessionStorage.setItem('toynovaCategoryFilter', currentCategoryFilter);
  sessionStorage.setItem('toynovaBrandFilter', currentBrandFilter);

  const url = new URL(window.location.href);
  url.searchParams.delete('category');
  url.searchParams.delete('brand');
  window.history.replaceState({}, '', `${url.pathname}${url.search ? `?${url.searchParams.toString()}` : ''}`);

  renderCategoryProducts();
  scrollToCategoryProducts();
}

function syncCategoryFiltersFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const categoryFromUrl = params.get('category');
  const brandFromUrl = params.get('brand');

  currentCategoryFilter = categoryFromUrl || 'All';
  currentBrandFilter = brandFromUrl || 'All';
  sessionStorage.setItem('toynovaCategoryFilter', currentCategoryFilter);
  sessionStorage.setItem('toynovaBrandFilter', currentBrandFilter);
  renderCategoryProducts();
}

function updateCategoryUrl() {
  const url = new URL(window.location.href);

  if (currentCategoryFilter && currentCategoryFilter !== 'All') {
    url.searchParams.set('category', currentCategoryFilter);
  } else {
    url.searchParams.delete('category');
  }

  if (currentBrandFilter && currentBrandFilter !== 'All') {
    url.searchParams.set('brand', currentBrandFilter);
  } else {
    url.searchParams.delete('brand');
  }

  window.history.replaceState({}, '', `${url.pathname}${url.search ? `?${url.searchParams.toString()}` : ''}`);
}

function scrollToCategoryProducts() {
  const productsSection = document.getElementById('categoriesProductsGrid');
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function filterProductsByCategory(selectedCategory) {
  const normalizedCategory = normalizeValue(selectedCategory);
  currentCategoryFilter = normalizedCategory ? selectedCategory : 'All';
  currentBrandFilter = 'All';
  sessionStorage.setItem('toynovaCategoryFilter', currentCategoryFilter);
  sessionStorage.setItem('toynovaBrandFilter', currentBrandFilter);

  updateCategoryUrl();
  renderCategoryProducts();
  scrollToCategoryProducts();
}

function applyCategoryFromUrl() {
  const selectedCategory = new URLSearchParams(window.location.search).get('category');

  if (selectedCategory) {
    filterProductsByCategory(selectedCategory);
    return;
  }

  currentCategoryFilter = 'All';
  currentBrandFilter = 'All';
  sessionStorage.setItem('toynovaCategoryFilter', currentCategoryFilter);
  sessionStorage.setItem('toynovaBrandFilter', currentBrandFilter);
  renderCategoryProducts();

  const productsSection = document.getElementById('categoriesProductsGrid');
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function filterByCategory(category) {
  currentCategoryFilter = currentCategoryFilter === category ? 'All' : category;
  currentBrandFilter = 'All';
  sessionStorage.setItem('toynovaCategoryFilter', currentCategoryFilter);
  sessionStorage.setItem('toynovaBrandFilter', currentBrandFilter);
  updateCategoryUrl();
  window.location.reload();
}

function filterByBrand(brandId, brandName = null) {
  const selectedBrand = brandName || brandId;
  currentBrandFilter = currentBrandFilter === selectedBrand ? 'All' : selectedBrand;
  sessionStorage.setItem('toynovaBrandFilter', currentBrandFilter);
  updateCategoryUrl();
  window.location.reload();
}

function renderCategoryProducts() {
  const grid = document.getElementById('categoriesProductsGrid');
  const title = document.getElementById('categoryProductsTitle');
  const subtitle = document.getElementById('categoryProductsSubtitle');
  const countPill = document.getElementById('categoryProductsCount');
  if (!grid) return;

  const filteredToys = toys.filter(toy => {
    const categoryMatch = matchesCategorySelection(toy, currentCategoryFilter);
    const brandMatch = currentBrandFilter === 'All' || toy.brand === currentBrandFilter;
    return categoryMatch && brandMatch;
  });

  if (title) {
    const selectedLabel = [currentCategoryFilter !== 'All' ? currentCategoryFilter : null, currentBrandFilter !== 'All' ? currentBrandFilter : null].filter(Boolean).join(' · ');
    title.textContent = selectedLabel ? `Showing ${selectedLabel}` : 'Showing All Products';
  }

  if (subtitle) {
    subtitle.textContent = filteredToys.length
      ? 'Products matching your selected category and brand are shown below.'
      : 'No products match this selection. Try another category or brand.';
  }

  if (countPill) {
    countPill.textContent = `${filteredToys.length} ${filteredToys.length === 1 ? 'product' : 'products'} found`;
  }

  const hasProductData = Array.isArray(toys) && toys.length > 0;

  document.querySelectorAll('.cat-card').forEach(card => {
    const category = card.getAttribute('data-category');
    const countEl = card.querySelector('.cat-count');
    const count = hasProductData ? toys.filter(toy => matchesCategorySelection(toy, category)).length : null;
    if (countEl) {
      countEl.textContent = count === null ? 'Loading…' : `${count} ${count === 1 ? 'product' : 'products'}`;
    }

    const isCategoryActive = currentCategoryFilter !== 'All' && normalizeValue(category) === normalizeValue(currentCategoryFilter);
    card.classList.toggle('active', isCategoryActive);
  });

  document.querySelectorAll('.brand-item').forEach(button => {
    const brand = button.getAttribute('data-brand');
    const small = button.querySelector('.brand-copy small');
    const count = hasProductData ? toys.filter(toy => toy.brand === brand).length : null;
    if (small) {
      small.textContent = count === null ? 'Loading…' : `${count} ${count === 1 ? 'product' : 'products'}`;
    }
    button.classList.toggle('active', brand === currentBrandFilter);
  });

  if (!filteredToys.length) {
    grid.innerHTML = `
      <div class="brand-empty">
        <p style="margin:0 0 12px; color:var(--text-main);">No products found in this category.</p>
        <button class="btn btn-primary" type="button" onclick="clearCategoryFilters()">Explore All Products</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filteredToys.map(toy => {
    const priceInPKR = toy.price * 278;
    const oldPriceInPKR = toy.oldPrice ? toy.oldPrice * 278 : 0;
    const stockLabel = toy.stock > 0 ? `${toy.stock} in stock` : 'Out of stock';
    const title = escapeHtml(toy.title);
    const titleJs = escapeJsString(toy.title);
    const image = escapeHtml(getToyImage(toy));
    const imageJs = escapeJsString(getToyImage(toy));
    const brand = escapeHtml(toy.brand);
    const category = escapeHtml(toy.cat || toy.category || 'Toys');
    return `
      <div class="toy-card fade-in" data-toy-id="${toy.id}">
        <div class="toy-img-wrap">
          ${toy.discount > 0 ? `<span class="toy-discount">-${toy.discount}%</span>` : ''}
          <button class="toy-wishlist" onclick="addToWishlist('${titleJs}', ${priceInPKR}, '${imageJs}', ${toy.id})" aria-label="Add to wishlist"><i class="far fa-heart"></i></button>
          <img class="toy-card-img" src="${image}" alt="${title}" loading="lazy">
          <div class="toy-quick-add">
            <button onclick="addToCart('${titleJs}', ${priceInPKR}, '${imageJs}', ${toy.id})"><i class="fas fa-shopping-cart"></i> Quick Add</button>
          </div>
        </div>
        <div class="toy-card-body">
          <div class="toy-category">${brand} · ${category}</div>
          <h3 class="toy-title">${title}</h3>
          <div class="toy-rating">
            <span class="stars">${'★'.repeat(Math.floor(toy.rating))}${toy.rating % 1 ? '☆' : ''}</span>
            <span>${toy.rating} (${toy.reviews})</span>
          </div>
          <div style="font-size:0.74rem;color:var(--text-dim);margin-bottom:10px">${stockLabel}</div>
          <div class="toy-card-bottom">
            <div>
              ${oldPriceInPKR ? `<span class="toy-old-price">PKR ${oldPriceInPKR.toLocaleString()}</span>` : ''}
              <span class="toy-price">PKR ${priceInPKR.toLocaleString()}</span>
            </div>
            <button class="toy-cart-btn" onclick="addToCart('${titleJs}', ${priceInPKR}, '${imageJs}', ${toy.id})" aria-label="Add to cart"><i class="fas fa-plus"></i></button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsString(value = '') {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r');
}

function updatePageUrl(pageId) {
  const url = new URL(window.location.href);
  if (pageId === 'home') {
    url.searchParams.delete('page');
  } else {
    url.searchParams.set('page', pageId);
  }
  window.history.replaceState({}, '', `${url.pathname}${url.search ? `?${url.searchParams.toString()}` : ''}`);
}

function getCurrentPageKey() {
  const pageParam = new URLSearchParams(window.location.search).get('page');
  if (pageParam && ['cart', 'wishlist', 'checkout'].includes(pageParam)) {
    return null;
  }

  const currentPage = window.location.pathname.split('/').pop()?.toLowerCase() || 'index.html';
  const pageMap = {
    'index.html': 'home',
    'shop.html': 'shop',
    'categories.html': 'categories',
    'about.html': 'about',
    'contact.html': 'contact',
    'blog.html': 'blog',
    'login.html': 'login',
    'signup.html': 'signup'
  };

  return pageMap[currentPage] || 'home';
}

function syncActiveNav(pageId = null) {
  const activePage = pageId || getCurrentPageKey();
  document.querySelectorAll('.nav-links a[data-page], .mobile-menu a[data-page]').forEach(link => {
    const isActive = activePage && link.getAttribute('data-page') === activePage;
    link.classList.toggle('active', isActive);
  });
}

function activatePage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const targetPage = document.getElementById(`page-${pageId}`);
  if (targetPage) targetPage.classList.add('active');

  syncActiveNav(pageId);

  window.scrollTo({ top: 0, behavior: 'smooth' });
  const hamburger = document.getElementById('hamburger');
  if (hamburger) hamburger.classList.remove('active');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) mobileMenu.classList.remove('open');

  if (pageId === 'cart') {
    renderCart();
  } else if (pageId === 'wishlist') {
    renderWishlist();
  } else if (pageId === 'checkout') {
    renderCheckoutPreview();
  }

  if (pageId === 'shop') {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryFromUrl = urlParams.get('category');
    setShopCategory(categoryFromUrl || 'All');
  }

  setTimeout(initAnimations, 100);
}

function navigateTo(pageId, category = null) {
  const routeMap = {
    home: 'index.html',
    shop: 'shop.html',
    categories: 'categories.html',
    about: 'about.html',
    contact: 'contact.html',
    blog: 'blog.html',
    login: 'login.html',
    signup: 'signup.html',
    cart: 'index.html?page=cart',
    wishlist: 'index.html?page=wishlist',
    checkout: 'index.html?page=checkout'
  };

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const isIndexPage = currentPage.toLowerCase() === 'index.html' || currentPage === '';

  if (pageId === 'login' || pageId === 'signup') {
    window.location.href = routeMap[pageId];
    return;
  }

  if (pageId === 'shop' && category) {
    currentShopCategory = category;
    sessionStorage.setItem('toynovaCategory', category);
    const targetUrl = new URL('shop.html', window.location.href);
    targetUrl.searchParams.set('category', category);
    window.location.href = targetUrl.toString();
    return;
  }

  if (pageId === 'home') {
    window.location.href = 'index.html';
    return;
  }

  if (pageId === 'shop') {
    window.location.href = 'shop.html';
    return;
  }

  if (pageId === 'categories') {
    const targetUrl = new URL('categories.html', window.location.href);
    if (category) {
      targetUrl.searchParams.set('category', category);
    }
    window.location.href = targetUrl.toString();
    return;
  }

  if (pageId === 'about' || pageId === 'contact' || pageId === 'blog') {
    window.location.href = routeMap[pageId];
    return;
  }

  if (pageId === 'cart' || pageId === 'wishlist' || pageId === 'checkout') {
    if (isIndexPage) {
      updatePageUrl(pageId);
      activatePage(pageId);
    } else {
      window.location.href = routeMap[pageId];
    }
    return;
  }

  updatePageUrl(pageId);
  activatePage(pageId);
}

/* ===== RENDER TOYS ===== */
function buildToyCards(items) {
  return items.map(t => {
    const priceInPKR = t.price * 278;
    const oldPriceInPKR = t.oldPrice ? t.oldPrice * 278 : 0;
    const stockLabel = t.stock > 0 ? `${t.stock} in stock` : 'Out of stock';
    const title = escapeHtml(t.title);
    const image = escapeHtml(getToyImage(t));
    const brand = escapeHtml(t.brand);
    const category = escapeHtml(t.cat || t.category || 'Toys');
    return `
    <div class="toy-card fade-in visible" data-toy-id="${t.id}" data-toy-price="${priceInPKR}" data-toy-img="${image}" data-toy-title="${title}">
      <div class="toy-img-wrap">
        ${t.discount > 0 ? `<span class="toy-discount">-${t.discount}%</span>` : ''}
        <button class="toy-wishlist" onclick="addToWishlist('${title}', ${priceInPKR}, '${image}', ${t.id})" aria-label="Add to wishlist"><i class="far fa-heart"></i></button>
        <img class="toy-card-img" src="${image}" alt="${title}" loading="lazy">
        <div class="toy-quick-add">
          <button onclick="addToCart('${title}', ${priceInPKR}, '${image}', ${t.id})"><i class="fas fa-shopping-cart"></i> Quick Add</button>
        </div>
      </div>
      <div class="toy-card-body">
        <div class="toy-category">${brand} · ${category}</div>
        <h3 class="toy-title">${title}</h3>
        <div class="toy-rating">
          <span class="stars">${'★'.repeat(Math.floor(t.rating))}${t.rating % 1 ? '☆' : ''}</span>
          <span>${t.rating} (${t.reviews})</span>
        </div>
        <div style="font-size:0.74rem;color:var(--text-dim);margin-bottom:10px">${stockLabel}</div>
        <div class="toy-card-bottom">
          <div>
            ${oldPriceInPKR ? `<span class="toy-old-price">PKR ${oldPriceInPKR.toLocaleString()}</span>` : ''}
            <span class="toy-price">PKR ${priceInPKR.toLocaleString()}</span>
          </div>
          <button class="toy-cart-btn" onclick="addToCart('${title}', ${priceInPKR}, '${image}', ${t.id})" aria-label="Add to cart"><i class="fas fa-plus"></i></button>
        </div>
      </div>
    </div>
  `;
  }).join('');
}

function renderToys(items = getVisibleToys()) {
  const targets = ['#featuredGrid', '#shopGrid'];
  const productCards = items.length ? buildToyCards(items) : '<div class="brand-empty">No products match your current search.</div>';

  targets.forEach(selector => {
    const grid = document.querySelector(selector);
    if (grid) {
      grid.innerHTML = productCards;
    }
  });

  updateWishlistHearts();
}

function initializeShopAndHomeRender() {
  renderCategoryProducts();
  renderToys();
  requestAnimationFrame(() => initAnimations());
  const initialCategory = new URLSearchParams(window.location.search).get('category') || 'All';
  setShopCategory(initialCategory);

  if (initialCategory !== 'All' && getVisibleToys().length === 0) {
    setShopCategory('All');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeShopAndHomeRender);
} else {
  initializeShopAndHomeRender();
}

window.navigateTo = navigateTo;
window.toggleMobile = toggleMobile;
window.showToast = showToast;
window.selectSearchResult = selectSearchResult;
window.filterByCategory = filterByCategory;
window.filterByBrand = filterByBrand;

/* ===== SHARED SCROLL EFFECTS ===== */
function initUniversalScrollEffects() {
  const navbar = document.getElementById('navbar');

  let progressWrap = document.querySelector('.scroll-progress');
  if (!progressWrap) {
    progressWrap = document.createElement('div');
    progressWrap.className = 'scroll-progress';
    progressWrap.setAttribute('aria-hidden', 'true');
    progressWrap.innerHTML = '<span></span>';
    document.body.appendChild(progressWrap);
  }

  let progressBar = progressWrap.querySelector('span');
  if (!progressBar) {
    progressBar = document.createElement('span');
    progressWrap.appendChild(progressBar);
  }

  let backToTop = document.querySelector('.back-to-top');
  if (!backToTop) {
    backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('type', 'button');
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTop);
  }

  let lastScrollTop = 0;
  let ticking = false;

  const updateScrollEffects = () => {
    const currentScrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progressPercent = maxScroll > 0 ? (currentScrollTop / maxScroll) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${Math.min(progressPercent, 100)}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', currentScrollTop > 500);
    }

    if (navbar) {
      navbar.classList.toggle('scrolled', currentScrollTop > 60);
      const shouldHide = currentScrollTop > 80 && currentScrollTop > lastScrollTop;
      navbar.classList.toggle('nav-hidden', shouldHide);
    }

    lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop;
    ticking = false;
  };

  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleScroll, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  updateScrollEffects();
}

initUniversalScrollEffects();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => syncActiveNav());
} else {
  syncActiveNav();
}

window.addEventListener('popstate', () => syncActiveNav());

/* ===== MOBILE MENU ===== */
function toggleMobile() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger) hamburger.classList.toggle('active');
  if (mobileMenu) mobileMenu.classList.toggle('open');
}

/* ===== TOAST ===== */
function showToast(msg, type = 'success') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${msg}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(40px)';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* ===== TESTIMONIALS SLIDER ===== */
let testiIndex = 0;
const testiTrack = document.getElementById('testiTrack');
function slideTesti(dir) {
  if (!testiTrack) return;
  const cards = testiTrack.querySelectorAll('.testi-card');
  if (!cards.length) return;
  const cardWidth = cards[0].offsetWidth + 24;
  testiIndex += dir;
  if (testiIndex < 0) testiIndex = cards.length - 1;
  if (testiIndex >= cards.length) testiIndex = 0;
  testiTrack.scrollTo({left: testiIndex * cardWidth, behavior: 'smooth'});
}
if (testiTrack) {
  setInterval(() => slideTesti(1), 5000);
}

/* ===== CHAT WIDGET ===== */
function toggleChat() {
  document.getElementById('chatBox').classList.toggle('open');
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  const messages = document.getElementById('chatMessages');
  messages.innerHTML += `<div class="chat-msg user">${msg}</div>`;
  input.value = '';
  messages.scrollTop = messages.scrollHeight;
  setTimeout(() => {
    const responses = [
      "That's a great question! Let me help you with that. 🧸",
      "We have amazing toys in that category! Check our shop page.",
      "Our team will get back to you with more details soon!",
      "Yes, we offer free shipping on orders over $50! 🚀",
      "I'd be happy to help you find the perfect toy!"
    ];
    messages.innerHTML += `<div class="chat-msg bot">${responses[Math.floor(Math.random() * responses.length)]}</div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 1000);
}

/* ===== DEAL TIMER ===== */
let dealTotal = 12 * 3600 + 34 * 60 + 56;
function updateDealTimer() {
  dealTotal--;
  if (dealTotal < 0) dealTotal = 24 * 3600;
  const h = Math.floor(dealTotal / 3600);
  const m = Math.floor((dealTotal % 3600) / 60);
  const s = dealTotal % 60;
  const dealHours = document.getElementById('dealHours');
  const dealMins = document.getElementById('dealMins');
  const dealSecs = document.getElementById('dealSecs');
  if (dealHours) dealHours.textContent = String(h).padStart(2, '0');
  if (dealMins) dealMins.textContent = String(m).padStart(2, '0');
  if (dealSecs) dealSecs.textContent = String(s).padStart(2, '0');
}
if (document.getElementById('dealHours') && document.getElementById('dealMins') && document.getElementById('dealSecs')) {
  setInterval(updateDealTimer, 1000);
}

/* ===== ANIMATIONS ===== */
function initAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in:not(.visible)');
  fadeElements.forEach(el => el.classList.add('visible'));

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.counter-num').forEach(el => {
      if (!el.dataset.animated) {
        animateCounter(el);
      }
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.querySelector('.counter-num')) {
          animateCounter(entry.target.querySelector('.counter-num'));
        }
      }
    });
  }, { threshold: 0.15 });

  fadeElements.forEach(el => observer.observe(el));

  document.querySelectorAll('.counter-num').forEach(el => {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counterObserver.observe(el);
  });
}

function animateCounter(el) {
  if (el.dataset.animated) return;
  el.dataset.animated = 'true';
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const divide = parseInt(el.dataset.divide || '1');
  const duration = 2000;
  const start = performance.now();
  
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(target * eased);
    let display = Math.floor(value / divide);
    if (prefix) display = prefix + display;
    if (suffix) display = display + suffix;
    el.textContent = display;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ===== LOGIN VALIDATION ===== */
function switchLoginTab(tab, btn) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const emailField = document.getElementById('loginEmailField');
  const phoneField = document.getElementById('loginPhoneField');
  if (tab === 'email') {
    emailField.style.display = 'block';
    phoneField.style.display = 'none';
  } else {
    emailField.style.display = 'none';
    phoneField.style.display = 'block';
  }
  validateLogin();
}

function validateLogin() {
  let valid = true;
  const emailField = document.getElementById('loginEmailField');
  const phoneField = document.getElementById('loginPhoneField');
  const emailInput = document.getElementById('loginEmail');
  const phoneInput = document.getElementById('loginPhone');
  const passwordInput = document.getElementById('loginPassword');
  const emailError = document.getElementById('loginEmailErr');
  const phoneError = document.getElementById('loginPhoneErr');
  const passwordError = document.getElementById('loginPasswordErr');
  const loginBtn = document.getElementById('loginBtn');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10,}$/;
  const pwRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (emailField.style.display !== 'none') {
    const email = emailInput.value.trim();
    const isEmailValid = emailRegex.test(email);
    if (!email) {
      valid = false;
      emailInput.classList.remove('success');
      emailInput.classList.add('error');
      emailError.classList.remove('show');
    } else if (!isEmailValid) {
      valid = false;
      emailInput.classList.add('error');
      emailInput.classList.remove('success');
      emailError.classList.add('show');
    } else {
      emailInput.classList.remove('error');
      emailInput.classList.add('success');
      emailError.classList.remove('show');
    }
  } else {
    const phone = phoneInput.value.trim();
    const isPhoneValid = phoneRegex.test(phone);
    if (!phone) {
      valid = false;
      phoneInput.classList.remove('success');
      phoneInput.classList.add('error');
      phoneError.classList.remove('show');
    } else if (!isPhoneValid) {
      valid = false;
      phoneInput.classList.add('error');
      phoneInput.classList.remove('success');
      phoneError.classList.add('show');
    } else {
      phoneInput.classList.remove('error');
      phoneInput.classList.add('success');
      phoneError.classList.remove('show');
    }
  }

  const password = passwordInput.value;
  const isPasswordValid = pwRegex.test(password);
  if (!password) {
    valid = false;
    passwordInput.classList.remove('success');
    passwordInput.classList.add('error');
    passwordError.classList.remove('show');
  } else if (!isPasswordValid) {
    valid = false;
    passwordInput.classList.add('error');
    passwordInput.classList.remove('success');
    passwordError.classList.add('show');
  } else {
    passwordInput.classList.remove('error');
    passwordInput.classList.add('success');
    passwordError.classList.remove('show');
  }

  loginBtn.disabled = !valid;
  return valid;
}

function handleLogin(e) {
  e.preventDefault();
  const button = document.getElementById('loginBtn');
  if (validateLogin()) {
    button.classList.add('loading');
    button.disabled = true;
    setTimeout(() => {
      button.classList.remove('loading');
      showToast('Login successful! Welcome back. 🚀', 'success');
      setTimeout(() => navigateTo('home'), 1200);
    }, 800);
  }
  return false;
}

/* ===== SIGNUP VALIDATION ===== */
function validateSignup() {
  let valid = true;
  const firstInput = document.getElementById('signupFirst');
  const lastInput = document.getElementById('signupLast');
  const emailInput = document.getElementById('signupEmail');
  const phoneInput = document.getElementById('signupPhone');
  const passwordInput = document.getElementById('signupPassword');
  const confirmInput = document.getElementById('signupConfirmPassword');
  const termsInput = document.getElementById('signupTerms');
  const firstError = document.getElementById('signupFirstErr');
  const lastError = document.getElementById('signupLastErr');
  const emailError = document.getElementById('signupEmailErr');
  const phoneError = document.getElementById('signupPhoneErr');
  const passwordError = document.getElementById('signupPasswordErr');
  const confirmError = document.getElementById('signupConfirmErr');
  const termsError = document.getElementById('signupTermsErr');
  const signupBtn = document.getElementById('signupBtn');
  const passwordMatch = document.getElementById('signupPasswordMatch');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10,}$/;
  const pwRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const first = firstInput.value.trim();
  if (first.length < 2) { valid = false; firstInput.classList.add('error'); firstInput.classList.remove('success'); firstError.classList.add('show'); } else { firstInput.classList.remove('error'); firstInput.classList.add('success'); firstError.classList.remove('show'); }

  const last = lastInput.value.trim();
  if (last.length < 2) { valid = false; lastInput.classList.add('error'); lastInput.classList.remove('success'); lastError.classList.add('show'); } else { lastInput.classList.remove('error'); lastInput.classList.add('success'); lastError.classList.remove('show'); }

  const email = emailInput.value.trim();
  if (!emailRegex.test(email)) { valid = false; emailInput.classList.add('error'); emailInput.classList.remove('success'); emailError.classList.add('show'); } else { emailInput.classList.remove('error'); emailInput.classList.add('success'); emailError.classList.remove('show'); }

  const phone = phoneInput.value.trim();
  if (!phoneRegex.test(phone)) { valid = false; phoneInput.classList.add('error'); phoneInput.classList.remove('success'); phoneError.classList.add('show'); } else { phoneInput.classList.remove('error'); phoneInput.classList.add('success'); phoneError.classList.remove('show'); }

  const password = passwordInput.value;
  if (!pwRegex.test(password)) { valid = false; passwordInput.classList.add('error'); passwordInput.classList.remove('success'); passwordError.classList.add('show'); } else { passwordInput.classList.remove('error'); passwordInput.classList.add('success'); passwordError.classList.remove('show'); }

  const confirmPassword = confirmInput.value;
  if (!confirmPassword) { valid = false; confirmInput.classList.add('error'); confirmInput.classList.remove('success'); confirmError.classList.add('show'); passwordMatch.textContent = ''; } else if (confirmPassword !== password) { valid = false; confirmInput.classList.add('error'); confirmInput.classList.remove('success'); confirmError.classList.add('show'); passwordMatch.textContent = 'Passwords do not match'; passwordMatch.style.color = 'var(--danger)'; } else { confirmInput.classList.remove('error'); confirmInput.classList.add('success'); confirmError.classList.remove('show'); passwordMatch.textContent = 'Passwords match'; passwordMatch.style.color = 'var(--success)'; }

  if (!termsInput.checked) { valid = false; termsError.classList.add('show'); } else { termsError.classList.remove('show'); }

  signupBtn.disabled = !valid;
  return valid;
}

function handleSignup(e) {
  e.preventDefault();
  const button = document.getElementById('signupBtn');
  if (validateSignup()) {
    button.classList.add('loading');
    button.disabled = true;
    setTimeout(() => {
      button.classList.remove('loading');
      showToast('Account created successfully! Welcome to ToyNova. 🎉', 'success');
      setTimeout(() => navigateTo('home'), 1200);
    }, 800);
  }
  return false;
}

/* ===== PASSWORD STRENGTH ===== */
function checkPasswordStrength(pw) {
  const bars = document.querySelectorAll('#pwStrength .password-strength-bar');
  let strength = 0;
  if (pw.length >= 8) strength++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) strength++;
  if (/\d/.test(pw)) strength++;
  if (/[@$!%*?&]/.test(pw)) strength++;

  const colors = ['#EF4444', '#F59E0B', '#A855F7', '#10B981'];
  bars.forEach((bar, i) => {
    if (i < strength) {
      bar.style.background = colors[strength - 1];
      bar.style.boxShadow = `0 0 8px ${colors[strength - 1]}`;
    } else {
      bar.style.background = 'rgba(255,255,255,0.1)';
      bar.style.boxShadow = 'none';
    }
  });

  const hints = ['Very Weak', 'Weak', 'Good', 'Strong', 'Very Strong'];
  const hintEl = document.getElementById('pwHint');
  if (pw.length > 0) {
    hintEl.textContent = hints[strength];
    hintEl.style.color = colors[strength - 1] || '#EF4444';
  } else {
    hintEl.textContent = '8+ chars, uppercase, lowercase, number, special';
    hintEl.style.color = 'var(--text-dim)';
  }
}

/* ===== TOGGLE PASSWORD ===== */
function togglePassword(id, btn) {
  const input = document.getElementById(id);
  const icon = btn.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.remove('fa-eye');
    icon.classList.add('fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.remove('fa-eye-slash');
    icon.classList.add('fa-eye');
  }
}

/* ===== FAQ TOGGLE ===== */
function toggleFaq(el) {
  el.parentElement.classList.toggle('open');
}

/* ===== CART & WISHLIST MANAGEMENT ===== */
function getCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 5000 ? 0 : 299;
  const tax = Math.round(subtotal * 0.08);
  const grandTotal = subtotal + shipping + tax;
  return { subtotal, shipping, tax, grandTotal };
}

function refreshCartUI() {
  updateCartCount();
  renderCart();
  renderCheckoutPreview();
}

function refreshWishlistUI() {
  updateWishlistCount();
  renderWishlist();
  updateWishlistHearts();
}

function saveCart() {
  localStorage.setItem('toynovaCart', JSON.stringify(cart));
  refreshCartUI();
}

function saveWishlist() {
  localStorage.setItem('toynovaWishlist', JSON.stringify(wishlist));
  refreshWishlistUI();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountEl = document.getElementById('cartCount');
  const cartCountMobileEl = document.getElementById('cartCountMobile');
  if (cartCountEl) cartCountEl.textContent = count;
  if (cartCountMobileEl) cartCountMobileEl.textContent = count;
}

function updateWishlistCount() {
  const count = wishlist.length;
  const wishlistCountEl = document.getElementById('wishlistCount');
  const wishlistCountMobileEl = document.getElementById('wishlistCountMobile');
  if (wishlistCountEl) wishlistCountEl.textContent = count;
  if (wishlistCountMobileEl) wishlistCountMobileEl.textContent = count;
}

function addToCart(title, price, img, productId = null) {
  const matchedProduct = productId ? toys.find(item => item.id === productId) : toys.find(item => item.title === title);
  const existingItem = cart.find(item => (matchedProduct && item.id === matchedProduct.id) || item.title === title);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: matchedProduct ? matchedProduct.id : Date.now(),
      title: title,
      price: price,
      img: img,
      quantity: 1,
      brand: matchedProduct?.brand || 'ToyNova',
      category: matchedProduct?.cat || matchedProduct?.category || 'Toys',
      stock: matchedProduct?.stock || 20
    });
  }
  saveCart();
  showToast(`${title} added to cart!`, 'success');
}

function removeFromCart(id) {
  const scrollY = window.scrollY;
  cart = cart.filter(item => item.id !== id);
  saveCart();
  showToast('Item removed from cart', 'success');
  requestAnimationFrame(() => {
    window.scrollTo({ top: scrollY, left: 0, behavior: 'auto' });
  });
}

function updateCartQuantity(id, quantity) {
  const item = cart.find(item => item.id === id);
  if (item) {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      item.quantity = quantity;
      saveCart();
    }
  }
}

function clearCart() {
  if (confirm('Are you sure you want to clear your cart?')) {
    cart = [];
    saveCart();
    showToast('Cart cleared', 'success');
  }
}

function addToWishlist(title, price, img, productId = null) {
  const matchedProduct = productId ? toys.find(item => item.id === productId) : toys.find(item => item.title === title);
  const exists = wishlist.find(item => (matchedProduct && item.id === matchedProduct.id) || item.title === title);
  if (exists) {
    wishlist = wishlist.filter(item => !(matchedProduct && item.id === matchedProduct.id) && item.title !== title);
    showToast(`${title} removed from wishlist`, 'success');
  } else {
    wishlist.push({
      id: matchedProduct ? matchedProduct.id : Date.now(),
      title: title,
      price: price,
      img: img,
      brand: matchedProduct?.brand || 'ToyNova',
      category: matchedProduct?.cat || matchedProduct?.category || 'Toys'
    });
    showToast(`${title} added to wishlist!`, 'success');
  }
  saveWishlist();
  updateWishlistHearts();
}

function addToCartAndRemoveFromWishlist(title, price, img, productId = null) {
  addToCart(title, price, img, productId);
  const matchedProduct = productId ? toys.find(item => item.id === productId) : toys.find(item => item.title === title);
  wishlist = wishlist.filter(item => !(matchedProduct && item.id === matchedProduct.id) && item.title !== title);
  localStorage.setItem('toynovaWishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  renderWishlist();
  updateWishlistHearts();
  showToast('Item moved to cart and removed from wishlist', 'success');
  setTimeout(() => {
    window.location.reload();
  }, 250);
}

function removeFromWishlist(id) {
  wishlist = wishlist.filter(item => item.id !== id);
  localStorage.setItem('toynovaWishlist', JSON.stringify(wishlist));
  updateWishlistCount();
  renderWishlist();
  updateWishlistHearts();
  showToast('Item removed from wishlist', 'success');
  setTimeout(() => {
    window.location.reload();
  }, 250);
}

function updateWishlistHearts() {
  document.querySelectorAll('.toy-wishlist').forEach(btn => {
    const card = btn.closest('.toy-card');
    if (card) {
      const title = card.querySelector('.toy-title').textContent;
      const isInWishlist = wishlist.some(item => item.title === title || item.id === Number(card.dataset.toyId));
      btn.classList.toggle('active', isInWishlist);
      const icon = btn.querySelector('i');
      if (isInWishlist) {
        icon.classList.remove('far');
        icon.classList.add('fas');
      } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
      }
    }
  });
}

function renderCart() {
  const container = document.getElementById('cartItemsContainer');
  const emptyMsg = document.getElementById('emptyCartMessage');
  const summaryCard = document.querySelector('.cart-summary-card');

  if (!container || !emptyMsg) return;
  
  if (cart.length === 0) {
    container.innerHTML = '';
    emptyMsg.style.display = 'block';
    if (summaryCard) summaryCard.style.display = 'none';
    return;
  }
  
  emptyMsg.style.display = 'none';
  if (summaryCard) summaryCard.style.display = 'block';
   
  container.innerHTML = cart.map(item => `
    <div class="cart-item fade-in">
      <div class="cart-item-img">
        <img src="${item.img}" alt="${item.title}" loading="lazy">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-brand">${item.brand}</div>
        <h3>${item.title}</h3>
        <div class="cart-item-price">PKR ${item.price.toLocaleString()}</div>
        <div class="cart-item-qty">
          <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">−</button>
          <input type="number" value="${item.quantity}" readonly>
          <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
        </div>
      </div>
      <div class="cart-item-actions">
        <span class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i> Remove</span>
      </div>
    </div>
  `).join('');
  
  updateCartTotals();
}

function updateCartTotals() {
  const { subtotal, shipping, tax, grandTotal } = getCartTotals();
  document.getElementById('subtotal').textContent = `PKR ${subtotal.toLocaleString()}`;
  document.getElementById('shipping').textContent = `PKR ${shipping.toLocaleString()}`;
  document.getElementById('tax').textContent = `PKR ${tax.toLocaleString()}`;
  document.getElementById('grandTotal').textContent = `PKR ${grandTotal.toLocaleString()}`;
  
  document.getElementById('checkoutSubtotal').textContent = `PKR ${subtotal.toLocaleString()}`;
  document.getElementById('checkoutShipping').textContent = `PKR ${shipping.toLocaleString()}`;
  document.getElementById('checkoutTax').textContent = `PKR ${tax.toLocaleString()}`;
  document.getElementById('checkoutTotal').textContent = `PKR ${grandTotal.toLocaleString()}`;
}

function renderWishlist() {
  const container = document.getElementById('wishlistItemsContainer');
  const emptyMsg = document.getElementById('emptyWishlistMessage');

  if (!container || !emptyMsg) return;
  
  if (wishlist.length === 0) {
    container.innerHTML = '';
    emptyMsg.style.display = 'block';
    return;
  }
  
  emptyMsg.style.display = 'none';
  
  container.innerHTML = `<div class="wishlist-grid">${wishlist.map(item => {
    const title = escapeHtml(item.title);
    const image = escapeHtml(item.img || '');
    const brand = escapeHtml(item.brand || 'ToyNova');
    return `
    <div class="wishlist-card fade-in">
      <div class="wishlist-card-img">
        <img src="${image}" alt="${title}" loading="lazy">
      </div>
      <div class="wishlist-brand">${brand}</div>
      <h3>${title}</h3>
      <div class="wishlist-price">PKR ${item.price.toLocaleString()}</div>
      <div class="wishlist-card-actions">
        <button class="btn-add" onclick="addToCartAndRemoveFromWishlist('${title}', ${item.price}, '${image}', ${item.id})"><i class="fas fa-shopping-cart"></i> Add to Cart</button>
        <button class="btn-remove" onclick="removeFromWishlist(${item.id})"><i class="fas fa-trash"></i></button>
      </div>
    </div>`;
  }).join('')}</div>`;
}

function renderCheckoutPreview() {
  const preview = document.getElementById('checkoutItemsPreview');
  if (!preview) return;
  preview.innerHTML = cart.map(item => `
    <div class="checkout-item-preview">
      <img src="${item.img}" alt="${item.title}" loading="lazy">
      <div class="checkout-item-preview-text">
        <div class="checkout-item-preview-name">${item.title}</div>
        <div class="checkout-item-preview-qty">Qty: ${item.quantity} × PKR ${item.price.toLocaleString()}</div>
      </div>
    </div>
  `).join('');
  updateCartTotals();
}

function placeOrder() {
  const fullName = document.getElementById('checkoutFullName').value.trim();
  const email = document.getElementById('checkoutEmail').value.trim();
  const phone = document.getElementById('checkoutPhone').value.trim();
  const street = document.getElementById('checkoutStreet').value.trim();
  const city = document.getElementById('checkoutCity').value.trim();
  const zip = document.getElementById('checkoutZip').value.trim();
  const terms = document.getElementById('checkoutTerms').checked;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\d{10,}$/;
  const zipRegex = /^[A-Za-z0-9\- ]{3,10}$/;
  
  if (!fullName || !email || !phone || !street || !city || !zip) {
    showToast('Please fill in all required fields', 'error');
    return;
  }
  if (!emailRegex.test(email)) {
    showToast('Please enter a valid email address', 'error');
    return;
  }
  if (!phoneRegex.test(phone)) {
    showToast('Please enter a valid phone number', 'error');
    return;
  }
  if (!zipRegex.test(zip)) {
    showToast('Please enter a valid ZIP/postal code', 'error');
    return;
  }
  if (!terms) {
    showToast('Please accept the terms and conditions', 'error');
    return;
  }
  if (cart.length === 0) {
    showToast('Your cart is empty', 'error');
    return;
  }
  
  const { grandTotal } = getCartTotals();
  const order = {
    id: 'ORD-' + Date.now(),
    customer: { fullName, email, phone },
    address: { street, city, zip },
    items: cart,
    total: grandTotal,
    date: new Date().toLocaleString()
  };

  console.info('Order submitted', order);
  showToast('Order placed successfully! 🎉', 'success');
  cart = [];
  saveCart();
  setTimeout(() => navigateTo('home'), 2000);
}

/* ===== PAYMENT METHOD HANDLER ===== */
document.addEventListener('DOMContentLoaded', function() {
  const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
  const initialPage = new URLSearchParams(window.location.search).get('page') || 'home';
  const legacyPageRedirects = {
    shop: 'shop.html',
    categories: 'categories.html',
    about: 'about.html',
    contact: 'contact.html',
    blog: 'blog.html'
  };

  if (window.location.pathname.toLowerCase().endsWith('index.html') && legacyPageRedirects[initialPage]) {
    window.location.replace(legacyPageRedirects[initialPage]);
    return;
  }

  if (initialPage !== 'home') {
    navigateTo(initialPage);
  }
  paymentMethods.forEach(method => {
    method.addEventListener('change', function() {
      const cardDetails = document.getElementById('cardPaymentDetails');
      if (this.value === 'card') {
        cardDetails.style.display = 'block';
      } else {
        cardDetails.style.display = 'none';
      }
    });
  });

  document.querySelectorAll('.nav-search-input').forEach(input => {
    input.addEventListener('input', (e) => {
      setSearchQuery(e.target.value);
      updateSearchResults(e.target.value);
    });
    input.addEventListener('focus', () => updateSearchResults(input.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (input.value.trim()) {
          setSearchQuery(input.value);
          navigateTo('shop');
        }
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-search')) {
      const dropdown = document.getElementById('searchDropdown');
      if (dropdown) dropdown.classList.remove('active');
    }
  });
  
  updateCartCount();
  updateWishlistCount();
  updateWishlistHearts();
});

/* ===== OVERRIDE TOYS RENDERING ===== */
const originalRenderToys = renderToys;
renderToys = function() {
  originalRenderToys.call(this);
  updateWishlistHearts();
};

/* ===== HERO ANIMATIONS ===== */
function initHeroAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Animated Counter
  function animateCounter() {
    const counters = document.querySelectorAll('.hero-stat-num[data-target]');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      gsap.to(counter, {
        textContent: target,
        duration: 2.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.hero-stats-row',
          start: 'top 80%',
          once: true
        },
        onUpdate: function() {
          counter.textContent = Math.floor(this.progress() * target);
        }
      });
    });
  }
  
  // Parallax Mouse Effect
  function heroParallax() {
    const heroVisual = document.querySelector('.hero-visual');
    if (!heroVisual) return;
    
    document.addEventListener('mousemove', (e) => {
      const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      
      gsap.to(heroVisual, {
        x: mouseX * 20,
        y: mouseY * 15,
        duration: 0.5,
        overwrite: 'auto'
      });
    });
  }
  
  // Floating Elements Animation
  function floatingElements() {
    const elements = document.querySelectorAll('.hero-float-element');
    elements.forEach(el => {
      const randomDelay = Math.random() * 0.5;
      gsap.to(el, {
        y: -10,
        duration: 2 + Math.random(),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: randomDelay
      });
    });
  }
  
  // Rotating Circles
  function rotatingCircles() {
    const circles = document.querySelectorAll('.hero-glow-circle');
    circles.forEach((circle, i) => {
      gsap.to(circle, {
        rotation: 360,
        duration: 20 + i * 5,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%'
      });
    });
  }
  
  // Scroll Indicator Animation
  function scrollIndicator() {
    const indicator = document.querySelector('.hero-scroll-indicator');
    if (!indicator) return;
    
    gsap.to(indicator, {
      opacity: 0.3,
      y: 10,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }
  
  // Call all animations
  animateCounter();
  heroParallax();
  floatingElements();
  rotatingCircles();
  scrollIndicator();
}

// Run on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHeroAnimations);
} else {
  initHeroAnimations();
}

/* ===== INITIAL LOAD ===== */
window.addEventListener('load', () => {
  renderCart();
  renderWishlist();
  renderCheckoutPreview();
  initHeroAnimations();
});




