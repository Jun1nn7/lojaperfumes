const perfumes = [
  {
    id: 1, name: "Malbec", brand: "O Boticário", category: "masculino", origin: "Nacional",
    line: "Malbec", version: "Desodorante Colônia (EDT)", gender: "Masculino", volume: "100 ml", family: "Amadeirado",
    description: "Amadeirado, intenso e sofisticado. Uma fragrância marcante para diferentes ocasiões.",
    price: 189.90, tag: "POPULAR",
    image: "https://cdn.shopify.com/s/files/1/0630/3029/6801/files/BT_11_24_MALBEC_DES_COL_REGULAR_RPCK_2024_100ml_84387_planta.jpg?v=1739401627"
  },
  {
    id: 2, name: "Kaiak", brand: "Natura", category: "masculino", origin: "Nacional",
    line: "Kaiak", version: "Desodorante Colônia", gender: "Masculino", volume: "100 ml", family: "Aromático / fresco",
    description: "Fresco e aromático, com perfil leve para acompanhar a rotina.",
    price: 139.90, tag: "CLÁSSICO",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3, name: "Lily", brand: "O Boticário", category: "feminino", origin: "Nacional",
    line: "Lily", version: "Eau de Parfum (EDP)", gender: "Feminino", volume: "75 ml", family: "Floral",
    description: "Floral elegante e delicado, com presença sofisticada.",
    price: 249.90, tag: "DESTAQUE",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4, name: "Good Girl", brand: "Carolina Herrera", category: "feminino", origin: "Importado",
    line: "Good Girl", version: "Eau de Parfum (EDP)", gender: "Feminino", volume: "80 ml", family: "Floral oriental",
    description: "Uma combinação envolvente de notas florais e doces.",
    price: 599.90, tag: "FAVORITO",
    image: "https://cdn.gbmedia.com.br/images/w_1500,f_webp,fl_progressive,q_auto:eco,w_800/v1/imagens/product/38273/4f792c37-87ca-4624-b94a-f979c765356e-good-girl-carolina-herrera-eau-de-parfum-perfume-feminino-30ml.png"
  },
  {
    id: 5, name: "La Vie Est Belle", brand: "Lancôme", category: "feminino", origin: "Importado",
    line: "La Vie Est Belle", version: "Eau de Parfum (EDP)", gender: "Feminino", volume: "75 ml", family: "Floral gourmand",
    description: "Doce, floral e sofisticado, com personalidade marcante.",
    price: 629.90, tag: "ELEGANTE",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 6, name: "1 Million", brand: "Rabanne", category: "masculino", origin: "Importado",
    line: "1 Million", version: "Eau de Toilette (EDT)", gender: "Masculino", volume: "100 ml", family: "Amadeirado especiado",
    description: "Notas amadeiradas e especiadas em uma fragrância intensa.",
    price: 569.90, tag: "POPULAR",
    image: "https://cdn.gbmedia.com.br/images/w_1500,f_webp,fl_progressive,q_auto:eco,w_800/v1/imagens/product/7519/6b8bebb3-6f36-4196-b0c9-8c641d4dc520-one-million-rabanne-eau-de-toilette-perfume-masculino-100ml.png"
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
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 9, name: "Sauvage", brand: "Dior", category: "masculino", origin: "Importado",
    line: "Sauvage", version: "Eau de Toilette (EDT)", gender: "Masculino", volume: "100 ml", family: "Aromático fougère",
    description: "Aromático, fresco e marcante, com estilo versátil.",
    price: 699.90, tag: "PREMIUM",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 10, name: "Asad", brand: "Lattafa", category: "arabico", origin: "Árabe",
    line: "Asad", version: "Eau de Parfum (EDP)", gender: "Masculino", volume: "100 ml", family: "Ambarado / especiado",
    description: "Notas quentes, especiadas e ambaradas em uma fragrância intensa.",
    price: 229.90, tag: "EM ALTA",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=85"
  }
];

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
      <div class="product-photo">
        <img src="${product.image}" alt="Frasco do perfume ${product.name} da marca ${product.brand}" loading="lazy">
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
          <button class="details-button" data-action="details" data-id="${product.id}" aria-expanded="false">Ver detalhes</button>
        </div>
        <div class="product-extra-details" id="product-details-${product.id}" hidden>
          <div class="perfume-specs">
            ${[
              ["Marca", product.brand], ["Linha", product.line], ["Versão", product.version],
              ["Gênero", product.gender], ["Conteúdo", product.volume],
              ["Família olfativa", product.family], ["Origem", product.origin]
            ].map(([label, value]) => `
              <div class="perfume-spec"><span>${label}</span><strong>${value}</strong></div>
            `).join("")}
          </div>
          <p class="details-disclaimer">Informações referentes à versão e ao tamanho indicados nesta página.</p>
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
        <img src="${product.image}" alt="">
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

  document.getElementById("dialog-content").innerHTML = `
    <div class="dialog-product">
      <img src="${product.image}" alt="Frasco do perfume ${product.name} da marca ${product.brand}">
      <div class="dialog-product-info">
        <span class="brand">${product.brand} · ${product.origin}</span>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <div class="perfume-specs">
          ${specifications.map(([label, value]) => `
            <div class="perfume-spec">
              <span>${label}</span>
              <strong>${value}</strong>
            </div>
          `).join("")}
        </div>
        <div class="price">${money(product.price)}</div>
        <p class="details-disclaimer">Informações referentes à versão e ao tamanho indicados nesta página. Alguns perfumes possuem outras versões e volumes.</p>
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

  if (button.dataset.action === "details") {
    const card = button.closest(".product-info");
    const details = card.querySelector(".product-extra-details");
    const isOpen = !details.hidden;
    details.hidden = isOpen;
    button.textContent = isOpen ? "Ver detalhes" : "Ocultar detalhes";
    button.setAttribute("aria-expanded", String(!isOpen));
  }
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
  return ({pending:"Aguardando envio", shipped:"Pedido enviado", delivered:"Entregue", return:"Devolução solicitada", refunded:"Reembolso concluído"})[status] || "Em atualização";
}
function renderProfile(tab = activeProfileTab) {
  activeProfileTab = tab;
  profileTabs.forEach(button => button.classList.toggle("active", button.dataset.profileTab === tab));
  const myOrders = orders.filter(order => order.email === currentAccount.email);
  const orderMarkup = list => list.length ? list.map(order => `
    <article class="account-order"><div><strong>Compra realizada</strong><small>${new Date(order.date).toLocaleDateString("pt-BR")}</small></div>
      <span class="order-status status-${order.status}">${orderStatusLabel(order.status)}</span>
      <p>${order.items.map(item => `${item.quantity}× ${item.name}`).join(" · ")}</p><strong>${money(order.total)}</strong>
    </article>`).join("") : `<p class="profile-empty">Você ainda não possui compras nesta conta.</p>`;
  if (tab === "overview") profilePanel.innerHTML = `<div class="profile-summary"><div><strong>${myOrders.length}</strong><span>Compras</span></div><div><strong>${myOrders.filter(o=>o.status==="pending").length}</strong><span>Aguardando envio</span></div><div><strong>${myOrders.filter(o=>o.status==="shipped").length}</strong><span>Enviados</span></div></div><h3>Pedidos recentes</h3>${orderMarkup}`;
  if (tab === "orders") profilePanel.innerHTML = `<h3>Todos os pedidos</h3>${orderMarkup}`;
  if (tab === "history") profilePanel.innerHTML = `<h3>Histórico de compras</h3>${orderMarkup}`;
  if (tab === "returns") { const returned=myOrders.filter(o=>["return","refunded"].includes(o.status)); profilePanel.innerHTML=`<h3>Devoluções e reembolsos</h3>${orderMarkup && returned.length ? orderMarkupFor(returned) : `<p class="profile-empty">Nenhuma devolução ou solicitação de reembolso registrada.</p>`}`; }
  if (tab === "account") profilePanel.innerHTML = `<h3>Meus dados</h3><div class="account-data"><p><b>Nome:</b> ${currentAccount.name}</p><p><b>E-mail:</b> ${currentAccount.email}</p><p><b>Telefone:</b> ${currentAccount.phone}</p><p><b>CPF:</b> ${currentAccount.cpf}</p><p><b>Endereço:</b> ${currentAccount.address}, ${currentAccount.number} ${currentAccount.complement || ""} — ${currentAccount.city}/${currentAccount.state}, ${currentAccount.zip}</p></div>`;
}
function orderMarkupFor(list) { return list.map(order=>`<article class="account-order"><div><strong>Compra realizada</strong><small>${new Date(order.date).toLocaleDateString("pt-BR")}</small></div><span class="order-status status-${order.status}">${orderStatusLabel(order.status)}</span><p>${order.items.map(item=>`${item.quantity}× ${item.name}`).join(" · ")}</p><strong>${money(order.total)}</strong></article>`).join(""); }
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
profilePanel.addEventListener("click", event=>{
  const button=event.target.closest("[data-order-action]"); if(!button) return;
  const order=orders.find(item=>String(item.id)===button.dataset.orderId && item.email===currentAccount.email); if(!order) return;
  order.status=button.dataset.orderAction; saveStore("essenceOrders",orders); renderProfile(); showToast("Status demonstrativo do pedido atualizado.");
});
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
