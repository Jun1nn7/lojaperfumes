const perfumes = [
  {
    id: 1, name: "Malbec", brand: "O Boticário", category: "masculino", origin: "Nacional",
    line: "Malbec", version: "Desodorante Colônia (EDT)", gender: "Masculino", volume: "100 ml", family: "Amadeirado",
    description: "Amadeirado, intenso e sofisticado. Uma fragrância marcante para diferentes ocasiões.",
    price: 189.90, tag: "POPULAR",
    image: "https://cdn.shopify.com/s/files/1/0630/3029/6801/files/BT_11_24_MALBEC_DES_COL_REGULAR_RPCK_2024_100ml_84387_planta.jpg?v=1739401627"
  },
  {
    id: 2, name: "Homem Sagaz", brand: "Natura", category: "masculino", origin: "Nacional",
    line: "Homem Sagaz", version: "Deo Parfum", gender: "Masculino", volume: "100 ml", family: "Amadeirado especiado",
    description: "Uma fragrância masculina intensa, com notas amadeiradas e especiadas, em um frasco vermelho marcante.",
    price: 139.90, tag: "NATURA",
    image: "https://production.na01.natura.com/dw/image/v2/BFKR_PRD/on/demandware.static/-/Sites-natura-br-storefront-catalog/default/dw38d49568/produto-joia/background/mobile/81951.jpg?q=80&sw=600",
    photoBg: "#21100f"
  },
  {
    id: 3, name: "Lily", brand: "O Boticário", category: "feminino", origin: "Nacional",
    line: "Lily", version: "Eau de Parfum (EDP)", gender: "Feminino", volume: "75 ml", family: "Floral",
    description: "Floral elegante e delicado, com presença sofisticada.",
    price: 249.90, tag: "DESTAQUE",
    image: "https://cdn.gbmedia.com.br/images/w_1500%2Cf_webp%2Cfl_progressive%2Cq_auto%3Aeco%2Cw_800/v1/imagens/products/B77524/Lily-Eau-de-Parfum-75ml-B77524_.jpg"
  },
  {
    id: 4, name: "Good Girl", brand: "Carolina Herrera", category: "feminino", origin: "Importado",
    line: "Good Girl", version: "Eau de Parfum (EDP)", gender: "Feminino", volume: "80 ml", family: "Floral oriental",
    description: "Uma combinação envolvente de notas florais e doces.",
    price: 599.90, tag: "FAVORITO",
    image: "https://medias.carolinaherrera.com/cdn-cgi/image/width=800,fit=contain,quality=90,format=auto/medias/sys_master/images/h6f/hf5/11053522812958/11053522747422/11053522747422.jpg"
  },
  {
    id: 5, name: "La Vie Est Belle", brand: "Lancôme", category: "feminino", origin: "Importado",
    line: "La Vie Est Belle", version: "Eau de Parfum (EDP)", gender: "Feminino", volume: "75 ml", family: "Floral gourmand",
    description: "Doce, floral e sofisticado, com personalidade marcante.",
    price: 629.90, tag: "ELEGANTE",
    image: "https://www.lancome.com.br/dw/image/v2/AAFM_PRD/on/demandware.static/-/Sites-lancome-latam-master-catalog/default/dwc97ce4dd/images/PACKSHOTS/FRAGRANCE/LVEB/00027-LAC-La-Vie-est-Belle-Eau-de-Parfum/lan_dmi_frag_la-vie-est-belle-edp-50ml_03605532612768_v1.webp?q=70&sfrm=jpg&sh=800&sm=cut&sw=800"
  },
  {
    id: 6, name: "1 Million", brand: "Rabanne", category: "masculino", origin: "Importado",
    line: "1 Million", version: "Eau de Toilette (EDT)", gender: "Masculino", volume: "100 ml", family: "Amadeirado especiado",
    description: "Notas amadeiradas e especiadas em uma fragrância intensa.",
    price: 569.90, tag: "POPULAR",
    image: "https://medias.rabanne.com/cdn-cgi/image/width=700,quality=90,format=auto/https://medias.rabanne.com/medias/sys_master/images/hc4/h76/11035894480926/11035894415390/11035894415390.jpg"
  },
  {
    id: 7, name: "Club de Nuit Intense", brand: "Armaf", category: "masculino", origin: "Importado",
    line: "Club de Nuit", version: "Eau de Parfum (EDP) — versão Man", gender: "Masculino", volume: "200 ml", family: "Cítrico amadeirado",
    description: "Perfil cítrico e amadeirado, conhecido pela projeção marcante.",
    price: 329.90, tag: "EM ALTA",
    image: "https://cdn.gbmedia.com.br/images/w_1500,f_webp,fl_progressive,q_auto:eco,w_800/v1/imagens/product/MP337442/df1c11eb-7919-4555-8014-0dc02acd847f-club-de-nuit-intense-man-armaf-eau-de-parfum-perfume-masculino-200ml.png"
  },
  {
    id: 8, name: "Yara", brand: "Lattafa", category: "arabico", origin: "Árabe",
    line: "Yara", version: "Eau de Parfum (EDP)", gender: "Feminino", volume: "100 ml", family: "Floral gourmand",
    description: "Aroma adocicado e cremoso, com estilo envolvente.",
    price: 259.90, tag: "QUERIDINHO",
    image: "https://cdn.dooca.store/181275/products/frasco-lattafa-yara-100ml-edp-perfume-feminino-rosa-dourado-ambar-perfumes.jpg?v=1771294241&webp=0"
  },
  {
    id: 9, name: "Sauvage", brand: "Dior", category: "masculino", origin: "Importado",
    line: "Sauvage", version: "Eau de Toilette (EDT)", gender: "Masculino", volume: "100 ml", family: "Aromático fougère",
    description: "Aromático, fresco e marcante, com estilo versátil.",
    price: 699.90, tag: "PREMIUM",
    image: "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Sites-master_dior/default/dw2ab6f7db/Y0685240/Y0685240_F068522009_E01_RHC.jpg?sw=800"
  },
  {
    id: 10, name: "Asad", brand: "Lattafa", category: "arabico", origin: "Árabe",
    line: "Asad", version: "Eau de Parfum (EDP)", gender: "Masculino", volume: "100 ml", family: "Ambarado / especiado",
    description: "Notas quentes, especiadas e ambaradas em uma fragrância intensa.",
    price: 229.90, tag: "EM ALTA",
    image: "https://media.douglas.nl/medias/Xgvjvh1191647-0-global.jpg?context=bWFzdGVyfGltYWdlc3wxNjQzMDl8aW1hZ2UvanBlZ3xhREl5TDJnNU5DODJNemN6TWpNeE5EUXdOamswTWk5WVozWnFkbWd4TVRreE5qUTNYekJmWjJ4dlltRnNMbXB3Wnd8ZWRmODJjMGQwMmM0N2MxZjFlOWVkYjhjZWNkMGQ4OWFmODQ4MGJlOTUzMjQxOTVlYTQ1YWUxYTliODVmN2RlOQ&grid=true",
    photoBg: "#d8d2c8"
  }
];

const perfumeAIProfiles = {
  "1": {
    "intensity": "Alta",
    "sweetness": "Baixa a moderada",
    "freshness": "Moderada",
    "character": "Amadeirado, elegante e marcante",
    "bestMoments": [
      "Encontros",
      "Eventos noturnos",
      "Uso cotidiano (para quem gosta de presença)"
    ],
    "period": [
      "Noite",
      "Dia (com moderação)"
    ],
    "climates": [
      "Ameno",
      "Frio"
    ],
    "versatility": "Média",
    "projection": "Marcante",
    "longevity": "A confirmar por testes/avaliações da versão",
    "style": [
      "Sofisticado",
      "Clássico",
      "Marcante"
    ],
    "notes": {
      "top": [],
      "heart": [],
      "base": []
    }
  },
  "2": {
    "intensity": "Alta",
    "sweetness": "Baixa a moderada",
    "freshness": "Baixa a moderada",
    "character": "Amadeirado e especiado, com perfil intenso",
    "bestMoments": [
      "Encontros",
      "Eventos",
      "Uso noturno"
    ],
    "period": [
      "Noite",
      "Dia (em pouca quantidade)"
    ],
    "climates": [
      "Ameno",
      "Frio"
    ],
    "versatility": "Média",
    "projection": "Marcante",
    "longevity": "A confirmar por testes/avaliações da versão",
    "style": [
      "Elegante",
      "Intenso",
      "Contemporâneo"
    ],
    "notes": {
      "top": [],
      "heart": [],
      "base": []
    }
  },
  "3": {
    "intensity": "Moderada",
    "sweetness": "Moderada",
    "freshness": "Moderada",
    "character": "Floral, delicado e sofisticado",
    "bestMoments": [
      "Trabalho",
      "Encontros",
      "Eventos durante o dia",
      "Ocasiões especiais"
    ],
    "period": [
      "Dia",
      "Noite"
    ],
    "climates": [
      "Ameno",
      "Quente (aplicação moderada)"
    ],
    "versatility": "Alta",
    "projection": "Moderada",
    "longevity": "A confirmar por testes/avaliações da versão",
    "style": [
      "Delicado",
      "Elegante",
      "Clássico"
    ],
    "notes": {
      "top": [],
      "heart": [],
      "base": []
    }
  },
  "4": {
    "intensity": "Alta",
    "sweetness": "Alta",
    "freshness": "Baixa",
    "character": "Floral oriental, adocicado e envolvente",
    "bestMoments": [
      "Jantar",
      "Encontro romântico",
      "Festas",
      "Eventos noturnos"
    ],
    "period": [
      "Noite",
      "Dia (em pouca quantidade)"
    ],
    "climates": [
      "Ameno",
      "Frio"
    ],
    "versatility": "Média",
    "projection": "Marcante",
    "longevity": "A confirmar por testes/avaliações da versão",
    "style": [
      "Sensual",
      "Ousado",
      "Sofisticado"
    ],
    "notes": {
      "top": [],
      "heart": [],
      "base": []
    }
  },
  "5": {
    "intensity": "Alta",
    "sweetness": "Alta",
    "freshness": "Baixa",
    "character": "Floral gourmand, doce e sofisticado",
    "bestMoments": [
      "Jantar",
      "Encontros",
      "Festas",
      "Eventos especiais"
    ],
    "period": [
      "Noite",
      "Dia (em pouca quantidade)"
    ],
    "climates": [
      "Ameno",
      "Frio"
    ],
    "versatility": "Média",
    "projection": "Marcante",
    "longevity": "A confirmar por testes/avaliações da versão",
    "style": [
      "Elegante",
      "Doce",
      "Marcante"
    ],
    "notes": {
      "top": [],
      "heart": [],
      "base": []
    }
  },
  "6": {
    "intensity": "Alta",
    "sweetness": "Moderada a alta",
    "freshness": "Moderada",
    "character": "Amadeirado especiado, quente e marcante",
    "bestMoments": [
      "Festas",
      "Baladas",
      "Encontros",
      "Eventos noturnos"
    ],
    "period": [
      "Noite",
      "Dia (em pouca quantidade)"
    ],
    "climates": [
      "Ameno",
      "Frio"
    ],
    "versatility": "Média",
    "projection": "Marcante",
    "longevity": "A confirmar por testes/avaliações da versão",
    "style": [
      "Ousado",
      "Moderno",
      "Marcante"
    ],
    "notes": {
      "top": [],
      "heart": [],
      "base": []
    }
  },
  "7": {
    "intensity": "Alta",
    "sweetness": "Baixa",
    "freshness": "Alta na abertura",
    "character": "Cítrico amadeirado, intenso e de presença",
    "bestMoments": [
      "Uso cotidiano",
      "Trabalho",
      "Passeios",
      "Eventos"
    ],
    "period": [
      "Dia",
      "Noite"
    ],
    "climates": [
      "Quente",
      "Ameno"
    ],
    "versatility": "Alta",
    "projection": "Marcante",
    "longevity": "A confirmar por testes/avaliações da versão",
    "style": [
      "Versátil",
      "Confiante",
      "Marcante"
    ],
    "notes": {
      "top": [],
      "heart": [],
      "base": []
    }
  },
  "8": {
    "intensity": "Moderada",
    "sweetness": "Alta",
    "freshness": "Baixa a moderada",
    "character": "Floral gourmand, doce e cremoso",
    "bestMoments": [
      "Passeios",
      "Encontros",
      "Uso cotidiano",
      "Ocasiões descontraídas"
    ],
    "period": [
      "Dia",
      "Noite"
    ],
    "climates": [
      "Ameno",
      "Frio",
      "Quente (aplicação moderada)"
    ],
    "versatility": "Alta",
    "projection": "Moderada",
    "longevity": "A confirmar por testes/avaliações da versão",
    "style": [
      "Doce",
      "Delicado",
      "Aconchegante"
    ],
    "notes": {
      "top": [],
      "heart": [],
      "base": []
    }
  },
  "9": {
    "intensity": "Moderada a alta",
    "sweetness": "Baixa",
    "freshness": "Alta",
    "character": "Aromático fougère, fresco e versátil",
    "bestMoments": [
      "Trabalho",
      "Faculdade",
      "Passeios",
      "Uso cotidiano",
      "Eventos informais"
    ],
    "period": [
      "Dia",
      "Noite"
    ],
    "climates": [
      "Quente",
      "Ameno"
    ],
    "versatility": "Alta",
    "projection": "Moderada a marcante",
    "longevity": "A confirmar por testes/avaliações da versão",
    "style": [
      "Fresco",
      "Moderno",
      "Versátil"
    ],
    "notes": {
      "top": [],
      "heart": [],
      "base": []
    }
  },
  "10": {
    "intensity": "Alta",
    "sweetness": "Moderada",
    "freshness": "Baixa",
    "character": "Ambarado e especiado, quente e intenso",
    "bestMoments": [
      "Festas",
      "Jantares",
      "Encontros",
      "Eventos noturnos"
    ],
    "period": [
      "Noite",
      "Dia (em pouca quantidade)"
    ],
    "climates": [
      "Ameno",
      "Frio"
    ],
    "versatility": "Média",
    "projection": "Marcante",
    "longevity": "A confirmar por testes/avaliações da versão",
    "style": [
      "Intenso",
      "Quente",
      "Marcante"
    ],
    "notes": {
      "top": [],
      "heart": [],
      "base": []
    }
  }
};
perfumes.forEach(product => { product.aiProfile = perfumeAIProfiles[product.id] || {}; });


/* MODELO PARA CADASTRAR NOVOS PERFUMES
   Copie a estrutura abaixo para um novo objeto dentro do array `perfumes`.
   Preencha os campos com dados confirmados da versão exata do produto.
   Use [] quando ainda não tiver notas confirmadas; não invente notas ou fixação.

   aiProfile: {
     intensity: "Baixa | Moderada | Alta",
     sweetness: "Baixa | Moderada | Alta",
     freshness: "Baixa | Moderada | Alta",
     character: "Descrição curta do perfil",
     bestMoments: ["Trabalho", "Jantar", "Festa"],
     period: ["Dia", "Noite"],
     climates: ["Quente", "Ameno", "Frio"],
     versatility: "Baixa | Média | Alta",
     projection: "Suave | Moderada | Marcante | A confirmar",
     longevity: "Informação confirmada ou 'A confirmar'",
     style: ["Elegante", "Fresco", "Doce"],
     notes: { top: [], heart: [], base: [] }
   }
*/

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const resultCount = document.getElementById("result-count");
const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
const cartItemsElement = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const drawerCount = document.getElementById("drawer-count");
const cartSubtotal = document.getElementById("cart-subtotal");
const dialog = document.getElementById("product-dialog");
const toast = document.getElementById("toast");

let activeCategory = "todos";
let favorites = new Set();
let cart = [];
let toastTimer;

const money = value => value.toLocaleString("pt-BR", {
  style: "currency", currency: "BRL"
});

function getVisibleProducts() {
  const term = searchInput.value.trim().toLocaleLowerCase("pt-BR");

  let visible = perfumes.filter(product => {
    const matchesText = `${product.name} ${product.brand}`.toLocaleLowerCase("pt-BR").includes(term);
    const matchesCategory =
      activeCategory === "todos" ||
      product.category === activeCategory ||
      (activeCategory === "importado" && product.origin === "Importado");
    const matchesFavorites = !showingFavorites || favorites.has(product.id);
    return matchesText && matchesCategory && matchesFavorites;
  });

  const sort = sortSelect.value;
  if (sort === "low") visible.sort((a, b) => a.price - b.price);
  if (sort === "high") visible.sort((a, b) => b.price - a.price);
  if (sort === "az") visible.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  return visible;
}

let showingFavorites = false;

function renderProducts() {
  const visible = getVisibleProducts();
  resultCount.textContent = `${visible.length} ${visible.length === 1 ? "produto" : "produtos"}`;

  if (!visible.length) {
    productGrid.innerHTML = `<div class="no-results">Nenhum perfume encontrado. Tente outra busca ou categoria.</div>`;
    return;
  }

  productGrid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-photo" style="--photo-bg: ${product.photoBg || "#282828"}">
        <img class="product-image product-image-${product.id}" src="${product.image}" alt="Frasco do perfume ${product.name} da marca ${product.brand}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
        <button class="favorite-button ${favorites.has(product.id) ? "is-favorite" : ""}"
          data-action="favorite" data-id="${product.id}"
          aria-label="${favorites.has(product.id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}">
          ${favorites.has(product.id) ? "♥" : "♡"}
        </button>
      </div>
      <div class="product-info">
        <span class="brand">${product.brand}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-bottom">
          <span class="price">${money(product.price)}</span>
          <button class="details-button" data-action="details" data-id="${product.id}">Ver detalhes</button>
        </div>
      </div>
    </article>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function addToCart(id) {
  const item = cart.find(entry => entry.id === id);
  if (item) item.quantity += 1;
  else cart.push({ id, quantity: 1 });
  renderCart();
  showToast("Perfume adicionado ao carrinho!");
}

function changeQuantity(id, amount) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(entry => entry.id !== id);
  renderCart();
  showToast("Produto removido do carrinho.");
}

function renderCart() {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => {
    const product = perfumes.find(p => p.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);

  cartCount.textContent = totalQuantity;
  drawerCount.textContent = `(${totalQuantity})`;
  cartSubtotal.textContent = money(subtotal);

  if (!cart.length) {
    cartItemsElement.innerHTML = `<div class="empty-cart">Seu carrinho está vazio.<br>Escolha um perfume para começar.</div>`;
    return;
  }

  cartItemsElement.innerHTML = cart.map(item => {
    const product = perfumes.find(p => p.id === item.id);
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="" style="background: ${product.photoBg || "#282828"}">
        <div>
          <h3>${product.name}</h3>
          <small>${product.brand}</small>
          <div class="quantity-controls">
            <button data-action="decrease" data-id="${product.id}" aria-label="Diminuir quantidade">−</button>
            <span>${item.quantity}</span>
            <button data-action="increase" data-id="${product.id}" aria-label="Aumentar quantidade">+</button>
          </div>
          <button class="remove-item" data-action="remove" data-id="${product.id}">Remover</button>
        </div>
        <span class="cart-item-price">${money(product.price * item.quantity)}</span>
      </div>
    `;
  }).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("visible");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("visible");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function showDetails(id) {
  const product = perfumes.find(p => p.id === id);
  if (!product) return;

  const specifications = [
    ["Marca", product.brand],
    ["Linha", product.line],
    ["Versão", product.version],
    ["Gênero", product.gender],
    ["Conteúdo", product.volume],
    ["Família olfativa", product.family],
    ["Origem", product.origin]
  ];
  const profile = product.aiProfile || {};
  const profileRows = [
    ["Intensidade", profile.intensity],
    ["Doçura", profile.sweetness],
    ["Frescor", profile.freshness],
    ["Projeção", profile.projection],
    ["Versatilidade", profile.versatility],
    ["Estilo", profile.character],
    ["Melhores ocasiões", profile.bestMoments?.join(" · ")],
    ["Período de uso", profile.period?.join(" · ")],
    ["Clima indicado", profile.climates?.join(" · ")],
    ["Fixação", profile.longevity]
  ].filter(([, value]) => value);
  const noteGroups = profile.notes || {};
  const noteLabels = [["top", "Notas de saída"], ["heart", "Notas de coração"], ["base", "Notas de fundo"]];

  document.getElementById("dialog-content").innerHTML = `
    <div class="dialog-product">
      <div class="dialog-product-photo" style="--photo-bg: ${product.photoBg || "#242424"}">
        <img src="${product.image}" alt="Frasco do perfume ${product.name} da marca ${product.brand}">
      </div>
      <div class="dialog-product-info">
        <span class="brand">${product.brand} · ${product.origin}</span>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <div class="price">${money(product.price)}</div>
        <h3 class="details-section-title">Informações do produto</h3>
        <div class="perfume-specs">
          ${specifications.map(([label, value]) => `
            <div class="perfume-spec">
              <span>${label}</span>
              <strong>${value}</strong>
            </div>
          `).join("")}
        </div>
        <h3 class="details-section-title">Perfil da fragrância</h3>
        <div class="perfume-specs perfume-ai-profile">
          ${profileRows.map(([label, value]) => `
            <div class="perfume-spec">
              <span>${label}</span>
              <strong>${value}</strong>
            </div>
          `).join("")}
        </div>
        <div class="perfume-notes">
          <h3 class="details-section-title">Pirâmide olfativa</h3>
          ${noteLabels.map(([key, label]) => `
            <div class="perfume-note-row"><span>${label}</span><strong>${(noteGroups[key] || []).length ? noteGroups[key].join(", ") : "Não cadastradas — adicionar após confirmação da marca ou fornecedor"}</strong></div>
          `).join("")}
        </div>
        <p class="details-disclaimer">Características de uso e intensidade são classificações orientativas da ESSENCE, não garantias de desempenho. Notas olfativas e fixação devem ser confirmadas para cada versão. Perfumes da mesma linha podem ter diferenças.</p>
        <button class="primary-button" data-action="dialog-add" data-id="${product.id}">
          Adicionar ao carrinho <span>→</span>
        </button>
      </div>
    </div>
  `;
  dialog.showModal();
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);

  if (button.dataset.action === "favorite") {
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    renderProducts();
    showToast(favorites.has(id) ? "Adicionado aos favoritos." : "Removido dos favoritos.");
  }

  if (button.dataset.action === "details") showDetails(id);
});

cartItemsElement.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);

  if (button.dataset.action === "increase") changeQuantity(id, 1);
  if (button.dataset.action === "decrease") changeQuantity(id, -1);
  if (button.dataset.action === "remove") removeFromCart(id);
});

document.getElementById("dialog-content").addEventListener("click", event => {
  const button = event.target.closest('[data-action="dialog-add"]');
  if (!button) return;
  addToCart(Number(button.dataset.id));
  dialog.close();
});

document.getElementById("filter-row").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  showingFavorites = false;
  document.getElementById("favorites-toggle").classList.remove("selected");
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.getElementById("favorites-toggle").addEventListener("click", event => {
  showingFavorites = !showingFavorites;
  event.currentTarget.classList.toggle("selected", showingFavorites);
  activeCategory = "todos";
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.category === "todos"));
  renderProducts();
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
  if (showingFavorites) showToast("Exibindo seus perfumes favoritos.");
});

document.getElementById("cart-open").addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
document.getElementById("continue-shopping").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("dialog-close").addEventListener("click", () => dialog.close());

// CONTA, PERFIL E PEDIDOS — demonstração local, sem servidor ou pagamentos reais.
const loginDialog = document.getElementById("login-dialog");
const loginForm = document.getElementById("login-form");
const loginOpenButton = document.getElementById("login-open");
const profileOpenButton = document.getElementById("profile-open");
const profileDialog = document.getElementById("profile-dialog");
const profilePanel = document.getElementById("profile-panel");
const profileTabs = document.querySelectorAll("[data-profile-tab]");
const readStore = key => { try { return JSON.parse(localStorage.getItem(key) || "null"); } catch { return null; } };
const saveStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));
async function hashPassword(password) {
  if (!window.crypto?.subtle) throw new Error("Este navegador não permite validar a senha neste modo. Abra o site por localhost ou HTTPS.");
  const bytes = new TextEncoder().encode(password);
  const digest = await window.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}
let currentAccount = readStore("essenceAccount");
let orders = readStore("essenceOrders") || [];
let activeProfileTab = "overview";

function updateAccountButtons() {
  loginOpenButton.hidden = !!currentAccount;
  profileOpenButton.hidden = !currentAccount;
  if (currentAccount) profileOpenButton.textContent = "Meu perfil";
}
function openRegistration() {
  document.getElementById("login-content").hidden = true;
  document.getElementById("register-content").hidden = false;
}
function openLogin() {
  document.getElementById("register-content").hidden = true;
  document.getElementById("login-content").hidden = false;
}
function orderStatusLabel(status) {
  return ({pending:"Aguardando envio", shipped:"Pedido enviado", delivered:"Entregue", return:"Devolução solicitada", refunded:"Reembolso concluído"})[status] || status;
}
function renderOrderCards(list, emptyMessage = "Você ainda não possui compras nesta conta.") {
  if (!list.length) return `<p class="profile-empty">${emptyMessage}</p>`;
  return list.map(order => `
    <article class="account-order">
      <div class="account-order-heading">
        <strong>Pedido #${order.id}</strong>
        <small>${new Date(order.date).toLocaleDateString("pt-BR")}</small>
      </div>
      <span class="order-status status-${order.status}">${orderStatusLabel(order.status)}</span>
      <p>${order.items.map(item => `${item.quantity}× ${item.name}`).join(" · ")}</p>
      <strong class="order-total">${money(order.total)}</strong>
    </article>
  `).join("");
}

function renderProfile(tab = activeProfileTab) {
  activeProfileTab = tab;
  profileTabs.forEach(button => button.classList.toggle("active", button.dataset.profileTab === tab));
  const myOrders = orders.filter(order => order.email === currentAccount.email);
  const orderCards = renderOrderCards(myOrders);

  if (tab === "overview") {
    profilePanel.innerHTML = `
      <div class="profile-summary">
        <div><strong>${myOrders.length}</strong><span>Compras</span></div>
        <div><strong>${myOrders.filter(order => order.status === "pending").length}</strong><span>Aguardando envio</span></div>
        <div><strong>${myOrders.filter(order => order.status === "shipped").length}</strong><span>Enviados</span></div>
      </div>
      <h3>Pedidos recentes</h3>${orderCards}
    `;
  } else if (tab === "orders") {
    profilePanel.innerHTML = `<h3>Todos os pedidos</h3>${orderCards}`;
  } else if (tab === "history") {
    profilePanel.innerHTML = `<h3>Histórico de compras</h3>${orderCards}`;
  } else if (tab === "returns") {
    const returnedOrders = myOrders.filter(order => ["return", "refunded"].includes(order.status));
    profilePanel.innerHTML = `<h3>Devoluções e reembolsos</h3>${renderOrderCards(returnedOrders, "Você ainda não possui devoluções ou reembolsos registrados.")}`;
  } else if (tab === "account") {
    profilePanel.innerHTML = `
      <h3>Meus dados</h3>
      <div class="account-data">
        <p><b>Nome:</b> ${currentAccount.name}</p>
        <p><b>E-mail:</b> ${currentAccount.email}</p>
        <p><b>Telefone:</b> ${currentAccount.phone}</p>
        <p><b>CPF:</b> ${currentAccount.cpf}</p>
        <p><b>Endereço:</b> ${currentAccount.address}, ${currentAccount.number} ${currentAccount.complement || ""} — ${currentAccount.city}/${currentAccount.state}, ${currentAccount.zip}</p>
      </div>
    `;
  }
}

function openProfile() { if (!currentAccount) { loginDialog.showModal(); return; } document.getElementById("profile-welcome").textContent = `Olá, ${currentAccount.name}! Acompanhe sua experiência na ESSENCE.`; renderProfile("overview"); profileDialog.showModal(); }

loginOpenButton.addEventListener("click", () => { openLogin(); loginDialog.showModal(); });
profileOpenButton.addEventListener("click", openProfile);
document.getElementById("login-close").addEventListener("click", () => loginDialog.close());
document.getElementById("profile-close").addEventListener("click", () => profileDialog.close());
document.getElementById("show-register").addEventListener("click", openRegistration);
document.getElementById("show-login").addEventListener("click", openLogin);
loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!loginForm.reportValidity()) return;
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  const saved = readStore("essenceAccount");
  if (!saved || saved.email.toLowerCase() !== email) {
    showToast("Conta não encontrada neste navegador. Crie sua conta primeiro.");
    return;
  }
  try {
    const passwordHash = await hashPassword(password);
    if (!saved.passwordHash || saved.passwordHash !== passwordHash) {
      showToast("E-mail ou senha incorretos.");
      return;
    }
    currentAccount = saved;
    loginDialog.close();
    updateAccountButtons();
    showToast(`Bem-vindo(a), ${currentAccount.name}!`);
    loginForm.reset();
  } catch (error) {
    showToast(error.message || "Não foi possível validar sua senha.");
  }
});
document.getElementById("register-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form).entries());
  if (data.password.length < 6) return;
  try {
    const passwordHash = await hashPassword(data.password);
    const { password, ...accountData } = data;
    accountData.email = accountData.email.trim().toLowerCase();
    accountData.passwordHash = passwordHash;
    saveStore("essenceAccount", accountData);
    currentAccount = accountData;
    form.reset();
    loginDialog.close();
    updateAccountButtons();
    showToast("Conta demonstrativa criada com sucesso!");
    openProfile();
  } catch (error) {
    showToast(error.message || "Não foi possível criar sua conta neste navegador.");
  }
});
profileTabs.forEach(button=>button.addEventListener("click",()=>renderProfile(button.dataset.profileTab)));
document.getElementById("profile-logout").addEventListener("click",()=>{currentAccount=null;updateAccountButtons();profileDialog.close();showToast("Você saiu da sua conta.");});

document.getElementById("checkout-button").addEventListener("click", () => {
  if (!cart.length) { showToast("Seu carrinho está vazio."); return; }
  if (!currentAccount) { showToast("Entre ou crie uma conta para registrar seu pedido demonstrativo."); closeCart(); openLogin(); loginDialog.showModal(); return; }
  const items=cart.map(item=>{const product=perfumes.find(p=>p.id===item.id);return {id:product.id,name:product.name,quantity:item.quantity,price:product.price};});
  const total=items.reduce((sum,item)=>sum+item.price*item.quantity,0);
  orders.unshift({id:Date.now().toString().slice(-8),email:currentAccount.email,date:new Date().toISOString(),items,total,status:"pending"});
  saveStore("essenceOrders",orders); cart=[];renderCart();closeCart();showToast("Pedido demonstrativo registrado! Aguardando envio.");openProfile();
});
updateAccountButtons();

renderProducts();
renderCart();
