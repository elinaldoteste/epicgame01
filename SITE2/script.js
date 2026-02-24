// Dados dos produtos
const products = [
    {
        id: 1,
        name: "Vestido Floral Midi",
        category: "feminino",
        price: 89.90,
        originalPrice: 129.90,
        rating: 4.5,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
        badge: "NOVO"
    },
    {
        id: 2,
        name: "Camiseta Básica Cotton",
        category: "masculino",
        price: 39.90,
        originalPrice: 59.90,
        rating: 4.2,
        reviews: 256,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        badge: "-33%"
    },
    {
        id: 3,
        name: "Bolsa Shoulder Bag",
        category: "acessorios",
        price: 149.90,
        originalPrice: 199.90,
        rating: 4.8,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
        badge: "TOP"
    },
    {
        id: 4,
        name: "Tênis Sneaker Urban",
        category: "feminino",
        price: 199.90,
        originalPrice: 299.90,
        rating: 4.6,
        reviews: 342,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        badge: "-33%"
    },
    {
        id: 5,
        name: "Jaqueta de Couro",
        category: "masculino",
        price: 299.90,
        originalPrice: 449.90,
        rating: 4.9,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        badge: "PROMO"
    },
    {
        id: 6,
        name: "Blusa de Tricô",
        category: "feminino",
        price: 79.90,
        originalPrice: 119.90,
        rating: 4.3,
        reviews: 198,
        image: "https://images.unsplash.com/photo-1434389677669-e382a71b716b?w=400",
        badge: "-33%"
    },
    {
        id: 7,
        name: "Relógio Smart Premium",
        category: "acessorios",
        price: 349.90,
        originalPrice: 499.90,
        rating: 4.7,
        reviews: 421,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        badge: "NOVIDADE"
    },
    {
        id: 8,
        name: "Calça Jeans Skinny",
        category: "feminino",
        price: 119.90,
        originalPrice: 179.90,
        rating: 4.4,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400",
        badge: "-33%"
    },
    {
        id: 9,
        name: "Óculos de Sol Vintage",
        category: "acessorios",
        price: 69.90,
        originalPrice: 99.90,
        rating: 4.1,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
        badge: "PROMO"
    },
    {
        id: 10,
        name: "Saia Plissada",
        category: "feminino",
        price: 89.90,
        originalPrice: 139.90,
        rating: 4.5,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400",
        badge: "NOVO"
    },
    {
        id: 11,
        name: "Boné Snapback",
        category: "masculino",
        price: 49.90,
        originalPrice: 79.90,
        rating: 4.0,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400",
        badge: "-38%"
    },
    {
        id: 12,
        name: "Pulseira Dourada",
        category: "acessorios",
        price: 29.90,
        originalPrice: 49.90,
        rating: 4.6,
        reviews: 178,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400",
        badge: "-40%"
    }
];

// Carrinho de compras
let cart = [];

// Favoritos
let favorites = [];

// Usuário logado
let currentUser = null;

// Carregar usuário do localStorage
function loadUser() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserUI();
    }
    
    // Criar usuário de teste se não existir
    createTestUser();
}

// Criar usuário de teste
function createTestUser() {
    const users = JSON.parse(localStorage.getItem('lojael_users') || '[]');
    const firstVisit = localStorage.getItem('lojael_first_visit');
    
    // Verificar se usuário teste já existe
    const testUserExists = users.some(function(u) {
        return u.email === 'teste@exemplo.com';
    });
    
    if (!testUserExists) {
        const testUser = {
            id: 999,
            name: 'Usuário Teste',
            email: 'teste@exemplo.com',
            password: '123456',
            phone: '(11) 99999-9999',
            createdAt: new Date().toISOString()
        };
        users.push(testUser);
        localStorage.setItem('lojael_users', JSON.stringify(users));
        
        // Mostrar mensagem de boas-vindas na primeira vez
        if (!firstVisit) {
            localStorage.setItem('lojael_first_visit', 'true');
            setTimeout(function() {
                alert('Bem-vindo ao SITE2!\n\nCredenciais de teste:\nEmail: teste@exemplo.com\nSenha: 123456\n\nOu cadastre-se gratuitement!');
            }, 1000);
        }
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products);
    initSlider();
    initFilters();
    initCart();
    initFavorites();
    initCheckout();
    initNewsletter();
    initLogin();
    loadUser();
    // Atualiza a UI do carrinho ao carregar
    updateCartUI();
    updateFavoritesUI();
});

// Renderizar produtos
function renderProducts(productsList) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = productsList.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image" onclick="openProductModal(${product.id})" style="cursor: pointer;">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button onclick="addToCart(${product.id})" title="Adicionar ao carrinho">
                        <i class="fas fa-shopping-bag"></i>
                    </button>
                    <button onclick="addToFavorites(${product.id})" title="Adicionar aos favoritos">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${getCategoryName(product.category)}</p>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    ${getStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    ${product.originalPrice ? `<span class="original-price">R$ ${product.originalPrice.toFixed(2).replace('.', ',')}</span>` : ''}
                    <span class="current-price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                    ${product.originalPrice ? `<span class="discount">-${Math.round((1 - product.price/product.originalPrice) * 100)}%</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Obter nome da categoria
function getCategoryName(category) {
    const categories = {
        'feminino': 'Feminino',
        'masculino': 'Masculino',
        'acessorios': 'Acessórios'
    };
    return categories[category] || category;
}

// Gerar estrelas de avaliação
function getStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Slider/Carrossel
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentSlide = 0;
    const totalSlides = slides.length;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Auto-play
    setInterval(nextSlide, 5000);
}

// Filtros de produtos
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            if (filter === 'all') {
                renderProducts(products);
            } else {
                const filteredProducts = products.filter(p => p.category === filter);
                renderProducts(filteredProducts);
            }
        });
    });
}

// Carrinho de compras
function initCart() {
    const cartModal = document.getElementById('cartModal');
    // Selecionar o ícone do carrinho (segundo .icon-item dentro de header-icons)
    const cartIcon = document.querySelectorAll('.header-icons .icon-item')[1];

    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            cartModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            closeCartModal();
        }
    });
}

function closeCartModal() {
    const cartModal = document.getElementById('cartModal');
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Favoritos
function initFavorites() {
    const favoritesModal = document.getElementById('favoritesModal');
    // Selecionar o ícone de favoritos (primeiro .icon-item dentro de header-icons)
    const favoritesIcon = document.querySelectorAll('.header-icons .icon-item')[0];

    if (favoritesIcon) {
        favoritesIcon.addEventListener('click', () => {
            favoritesModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    favoritesModal.addEventListener('click', (e) => {
        if (e.target === favoritesModal) {
            closeFavoritesModal();
        }
    });
}

function closeFavoritesModal() {
    const favoritesModal = document.getElementById('favoritesModal');
    favoritesModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Checkout - Finalizar Compra
function initCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutForm = document.getElementById('checkoutForm');
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                showNotification('Seu carrinho está vazio!');
                return;
            }
            openCheckoutModal();
        });
    }
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processCheckout();
        });
    }
    
    // Máscaras de formatação
    const cpfInput = document.getElementById('customerCPF');
    const phoneInput = document.getElementById('customerPhone');
    const cepInput = document.getElementById('cep');
    
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.substring(0, 11);
            if (value.length > 9) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
            } else if (value.length > 6) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})/, '$1.$2.$3');
            } else if (value.length > 3) {
                value = value.replace(/(\d{3})(\d{3})/, '$1.$2');
            }
            e.target.value = value;
        });
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.substring(0, 11);
            if (value.length > 10) {
                value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            } else if (value.length > 6) {
                value = value.replace(/(\d{2})(\d{4})/, '($1) $2');
            } else if (value.length > 2) {
                value = value.replace(/(\d{2})/, '($1) ');
            }
            e.target.value = value;
        });
    }
    
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.substring(0, 8);
            if (value.length > 5) {
                value = value.replace(/(\d{5})(\d{3})/, '$1-$2');
            }
            e.target.value = value;
        });
    }
}

function openCheckoutModal() {
    const checkoutModal = document.getElementById('checkoutModal');
    const cartModal = document.getElementById('cartModal');
    
    // Fechar modal do carrinho
    if (cartModal) {
        cartModal.classList.remove('active');
    }
    
    // Preencher resumo do pedido
    updateCheckoutSummary();
    
    // Abrir modal de checkout
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
    const checkoutModal = document.getElementById('checkoutModal');
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
}

function updateCheckoutSummary() {
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    if (checkoutItems) {
        checkoutItems.innerHTML = cart.map(item => `
            <div class="checkout-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="checkout-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.size ? 'Tamanho: ' + item.size : ''} ${item.color ? ' | Cor: ' + item.color : ''} | Qtd: ${item.quantity}</p>
                </div>
                <span>R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
            </div>
        `).join('');
    }
    
    if (checkoutTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        checkoutTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }
}

function processCheckout() {
    const cpfInput = document.getElementById('customerCPF');
    const cpf = cpfInput.value.replace(/\D/g, '');
    
    if (cpf.length !== 11) {
        showNotification('CPF inválido! Por favor, digite 11 dígitos.');
        return;
    }
    
    const form = document.getElementById('checkoutForm');
    const formData = new FormData(form);
    
    // E-mail do dono do site
    const ownerEmailInput = document.getElementById('ownerEmail');
    const ownerEmail = ownerEmailInput ? ownerEmailInput.value : 'seuemail@dominio.com';
    
    const order = {
        customer: {
            name: formData.get('customerName'),
            email: formData.get('customerEmail'),
            phone: formData.get('customerPhone'),
            cpf: formData.get('customerCPF')
        },
        address: {
            cep: formData.get('cep'),
            address: formData.get('address'),
            number: formData.get('number'),
            complement: formData.get('complement'),
            neighborhood: formData.get('neighborhood'),
            city: formData.get('city'),
            state: formData.get('state')
        },
        paymentMethod: formData.get('paymentMethod'),
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    // Criar assunto e corpo do e-mail
    const subject = `Novo Pedido - ${new Date().toLocaleDateString('pt-BR')}`;
    
    let body = `*NOVO PEDIDO - E-Commerce*%0D%0A%0D%0A`;
    body += `*DADOS DO CLIENTE*%0D%0A`;
    body += `Nome: ${order.customer.name}%0D%0A`;
    body += `Email: ${order.customer.email}%0D%0A`;
    body += `Telefone: ${order.customer.phone}%0D%0A`;
    body += `CPF: ${order.customer.cpf}%0D%0A%0D%0A`;
    body += `*ENDEREÇO DE ENTREGA*%0D%0A`;
    body += `CEP: ${order.address.cep}%0D%0A`;
    body += `Endereço: ${order.address.address}, ${order.address.number}%0D%0A`;
    body += `Complemento: ${order.address.complement || 'N/A'}%0D%0A`;
    body += `Bairro: ${order.address.neighborhood}%0D%0A`;
    body += `Cidade: ${order.address.city}%0D%0A`;
    body += `Estado: ${order.address.state}%0D%0A%0D%0A`;
    body += `*PAGAMENTO*%0D%0A`;
    const paymentMethods = {
        'creditCard': 'Cartão de Crédito',
        'boleto': 'Boleto Bancário',
        'pix': 'PIX'
    };
    body += `Forma: ${paymentMethods[order.paymentMethod]}%0D%0A%0D%0A`;
    body += `*PRODUTOS*%0D%0A`;
    order.items.forEach((item, index) => {
        body += `${index + 1}. ${item.name}%0D%0A`;
        body += `   Tamanho: ${item.size || 'N/A'} | Cor: ${item.color || 'N/A'}%0D%0A`;
        body += `   Qtd: ${item.quantity} | R$ ${item.price.toFixed(2).replace('.', ',')}%0D%0A`;
    });
    body += `%0D%0A*TOTAL: R$ ${order.total.toFixed(2).replace('.', ',')}*`;
    
    // Criar objeto do pedido
    const orderData = {
        id: '#' + (Math.floor(Math.random() * 9000) + 1000),
        customer: order.customer,
        address: order.address,
        paymentMethod: order.paymentMethod,
        items: order.items,
        total: order.total,
        status: 'pending',
        date: new Date().toLocaleDateString('pt-BR'),
        datetime: new Date().toISOString()
    };
    
    // IMPORTANTE: Salvar no localStorage PRIMEIRO (funciona mesmo sem PHP)
    const orders = JSON.parse(localStorage.getItem('lojael_orders') || '[]');
    orders.unshift(orderData);
    localStorage.setItem('lojael_orders', JSON.stringify(orders));
    console.log('Pedido salvo! Total de pedidos:', orders.length);
    
    // Limpar carrinho e fechar modal
    cart = [];
    updateCartUI();
    closeCheckoutModal();
    showNotification('Pedido realizado com sucesso! Você pode acompanhar em Área Administrativa.');
    
    // Limpar carrinho e fechar modal
    cart = [];
    updateCartUI();
    closeCheckoutModal();
    showNotification('Pedido realizado com sucesso! Você pode acompanhar em Área Administrativa.');
    
    // Agora tenta enviar para o backend (opcional - não bloqueia se falhar)
    fetch('send-order.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(order)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification('Pedido enviado com sucesso!');
        }
    })
    .catch(err => {
        // Pedido já foi salvo no localStorage, então não precisa fazer nada
        console.log('Pedido salvo localmente (PHP não disponível)');
    });
}

function updateFavoritesUI() {
    const favoritesItems = document.getElementById('favoritesItems');
    const favoritesCount = document.querySelector('.favorites-count');

    // Atualizar contagem no ícone de favoritos
    if (favoritesCount) {
        favoritesCount.textContent = favorites.length;
        
        if (favorites.length > 0) {
            favoritesCount.style.opacity = '1';
        } else {
            favoritesCount.style.opacity = '0';
        }
    }

    if (favoritesItems) {
        if (favorites.length === 0) {
            favoritesItems.innerHTML = '<p style="text-align: center; padding: 40px; color: #888;">Você não tem favoritos ainda</p>';
        } else {
            favoritesItems.innerHTML = favorites.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                        <div class="cart-item-actions">
                            <button onclick="addToCart(${item.id})" class="add-to-cart-from-fav">Adicionar ao Carrinho</button>
                            <button onclick="removeFromFavorites(${item.id})" class="remove-from-fav">Remover</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
}

function removeFromFavorites(productId) {
    favorites = favorites.filter(item => item.id !== productId);
    updateFavoritesUI();
    showNotification('Produto removido dos favoritos!');
}

function addToCart(productId, size = null, color = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            size: size,
            color: color
        });
    }

    updateCartUI();
    
    // Abre o modal do carrinho automaticamente
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    showNotification('Produto adicionado ao carrinho!');
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    updateCartUI();
}

function updateQuantity(productId, change, size) {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId, size);
    } else {
        updateCartUI();
    }
}

function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.querySelector('.cart-count');
    const cartTotal = document.getElementById('cartTotal');

    // Atualizar contagem no ícone do carrinho
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Mostrar badge sempre, mas com opacidade quando vazio
        if (totalItems > 0) {
            cartCount.style.opacity = '1';
        } else {
            cartCount.style.opacity = '0';
        }
    }

    // Atualizar itens no modal
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; padding: 40px; color: #888;">Seu carrinho está vazio</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                        <p class="cart-item-variants">
                            ${item.size ? `<span>Tamanho: ${item.size}</span>` : ''}
                            ${item.color ? `<span>Cor: ${item.color}</span>` : ''}
                        </p>
                        <div class="cart-item-quantity">
                            <button onclick="updateQuantity(${item.id}, -1, '${item.size || ''}')">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1, '${item.size || ''}')">+</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    // Atualizar total
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }
}

function addToFavorites(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = favorites.find(item => item.id === productId);
    
    if (existingItem) {
        showNotification('Este produto já está nos favoritos!');
    } else {
        favorites.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image
        });
        updateFavoritesUI();
        showNotification('Produto adicionado aos favoritos!');
    }
}

// Modal de Produto
let selectedSize = null;
let selectedColor = null;

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Resetar seleção
    selectedSize = null;
    selectedColor = null;

    // Cores específicas por produto
    const productColors = {
        1: [{ name: "Rosa", hex: "#FF69B4" }, { name: "Azul", hex: "#4169E1" }, { name: "Branco", hex: "#FFFFFF" }],
        2: [{ name: "Preto", hex: "#000000" }, { name: "Branco", hex: "#FFFFFF" }, { name: "Cinza", hex: "#808080" }],
        3: [{ name: "Marrom", hex: "#8B4513" }, { name: "Preto", hex: "#000000" }, { name: "Bege", hex: "#F5F5DC" }],
        4: [{ name: "Branco", hex: "#FFFFFF" }, { name: "Preto", hex: "#000000" }, { name: "Vermelho", hex: "#FF0000" }],
        5: [{ name: "Preto", hex: "#000000" }, { name: "Marrom", hex: "#8B4513" }],
        6: [{ name: "Cream", hex: "#FFFDD0" }, { name: "Rosa", hex: "#FFB6C1" }, { name: "Cinza", hex: "#A9A9A9" }],
        7: [{ name: "Prata", hex: "#C0C0C0" }, { name: "Ouro", hex: "#FFD700" }, { name: "Preto", hex: "#000000" }],
        8: [{ name: "Azul", hex: "#000080" }, { name: "Preto", hex: "#000000" }, { name: "Cinza", hex: "#708090" }],
        9: [{ name: "Preto", hex: "#000000" }, { name: "Marrom", hex: "#8B4513" }, { name: "Dourado", hex: "#DAA520" }],
        10: [{ name: "Preto", hex: "#000000" }, { name: "Vermelho", hex: "#DC143C" }, { name: "Azul", hex: "#4682B4" }],
        11: [{ name: "Preto", hex: "#000000" }, { name: "Vermelho", hex: "#FF0000" }, { name: "Azul", hex: "#0000FF" }, { name: "Verde", hex: "#a2c506" }],
        12: [{ name: "Dourado", hex: "#FFD700" }, { name: "Prata", hex: "#C0C0C0" }, { name: "Rose Gold", hex: "#B76E79" }]
    };
    
    const colors = productColors[product.id] || [{ name: "Preto", hex: "#000000" }, { name: "Branco", hex: "#FFFFFF" }];
    const firstColor = colors[0] ? colors[0].name : 'Preto';

    // Criar ou obter modal
    let modal = document.getElementById('productModal');
    const isNewModal = !modal;
    
    if (isNewModal) {
        modal = document.createElement('div');
        modal.id = 'productModal';
        modal.className = 'product-modal';
        modal.innerHTML = `
            <div class="product-modal-content">
                <button class="close-product-modal"><i class="fas fa-times"></i></button>
                <div class="product-modal-grid">
                    <div class="product-modal-image">
                        <img id="modalProductImage" src="" alt="">
                    </div>
                    <div class="product-modal-details">
                        <p class="modal-product-category" id="modalProductCategory"></p>
                        <h2 class="modal-product-title" id="modalProductName"></h2>
                        <div class="modal-product-rating" id="modalProductRating"></div>
                        <div class="modal-product-price">
                            <span class="modal-original-price" id="modalOriginalPrice"></span>
                            <span class="modal-current-price" id="modalCurrentPrice"></span>
                            <span class="modal-discount" id="modalDiscount"></span>
                        </div>
                        <p class="modal-product-description" id="modalProductDescription"></p>
                        <div class="modal-product-options">
                            <div class="option-group">
                                <label>Tamanho: <span id="selectedSizeDisplay" style="color: #e74c3c; font-weight: normal;"></span></label>
                                <div class="size-options" id="sizeOptions">
                                    <button class="size-btn" data-size="P">P</button>
                                    <button class="size-btn" data-size="M">M</button>
                                    <button class="size-btn" data-size="G">G</button>
                                    <button class="size-btn" data-size="GG">GG</button>
                                </div>
                            </div>
                            <div class="option-group">
                                <label>Cor: <span id="selectedColorDisplay" style="color: #e74c3c; font-weight: normal;"></span></label>
                                <div class="color-options" id="colorOptions"></div>
                            </div>
                        </div>
                        <div class="modal-product-actions">
                            <button class="modal-add-to-cart" id="modalAddToCart">Adicionar ao Carrinho</button>
                            <button class="modal-add-to-favorites"><i class="far fa-heart"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Fechar modal
        modal.querySelector('.close-product-modal').addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Atualizar botões de cor com as cores do produto
    const colorOptionsContainer = document.getElementById('colorOptions');
    colorOptionsContainer.innerHTML = colors.map((color, index) => 
        `<button class="color-btn ${index === 0 ? 'active' : ''}" data-color="${color.name}" style="background: ${color.hex}; ${color.name === 'Branco' ? 'border: 1px solid #ddd;' : ''}"></button>`
    ).join('');
    
    // Resetar visualização
    document.getElementById('selectedSizeDisplay').textContent = '';
    document.getElementById('selectedColorDisplay').textContent = `(${firstColor})`;
    selectedColor = firstColor;
    
    // Adicionar eventos aos botões de tamanho
    const sizeBtns = modal.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.onclick = function() {
            sizeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedSize = this.dataset.size;
            document.getElementById('selectedSizeDisplay').textContent = `(${selectedSize})`;
        };
    });
    
    // Adicionar eventos aos botões de cor
    const colorBtns = modal.querySelectorAll('.color-btn');
    colorBtns.forEach(btn => {
        btn.onclick = function() {
            colorBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedColor = this.dataset.color;
            document.getElementById('selectedColorDisplay').textContent = `(${selectedColor})`;
        };
    });
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'productModal';
        modal.className = 'product-modal';
        modal.innerHTML = `
            <div class="product-modal-content">
                <button class="close-product-modal"><i class="fas fa-times"></i></button>
                <div class="product-modal-grid">
                    <div class="product-modal-image">
                        <img id="modalProductImage" src="" alt="">
                    </div>
                    <div class="product-modal-details">
                        <p class="modal-product-category" id="modalProductCategory"></p>
                        <h2 class="modal-product-title" id="modalProductName"></h2>
                        <div class="modal-product-rating" id="modalProductRating"></div>
                        <div class="modal-product-price">
                            <span class="modal-original-price" id="modalOriginalPrice"></span>
                            <span class="modal-current-price" id="modalCurrentPrice"></span>
                            <span class="modal-discount" id="modalDiscount"></span>
                        </div>
                        <p class="modal-product-description" id="modalProductDescription"></p>
                        <div class="modal-product-options">
                            <div class="option-group">
                                <label>Tamanho: <span id="selectedSizeDisplay" style="color: #e74c3c; font-weight: normal;"></span></label>
                                <div class="size-options" id="sizeOptions">
                                    <button class="size-btn" data-size="P">P</button>
                                    <button class="size-btn" data-size="M">M</button>
                                    <button class="size-btn" data-size="G">G</button>
                                    <button class="size-btn" data-size="GG">GG</button>
                                </div>
                            </div>
                            <div class="option-group">
                                <label>Cor: <span id="selectedColorDisplay" style="color: #e74c3c; font-weight: normal;"></span></label>
                                <div class="color-options" id="colorOptions">
                                    ${colorButtons}
                                </div>
                            </div>
                        </div>
                        <div class="modal-product-actions">
                            <button class="modal-add-to-cart" id="modalAddToCart">Adicionar ao Carrinho</button>
                            <button class="modal-add-to-favorites"><i class="far fa-heart"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Fechar modal
        modal.querySelector('.close-product-modal').addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Adicionar eventos de clique para tamanhos
        setTimeout(() => {
            const sizeBtns = modal.querySelectorAll('.size-btn');
            sizeBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    sizeBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    selectedSize = this.dataset.size;
                    document.getElementById('selectedSizeDisplay').textContent = `(${selectedSize})`;
                });
            });
            
            const colorBtns = modal.querySelectorAll('.color-btn');
            colorBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    colorBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    selectedColor = this.dataset.color;
                    document.getElementById('selectedColorDisplay').textContent = `(${selectedColor})`;
                });
            });
        }, 100);
    }

    // Preencher dados do produto
    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductImage').alt = product.name;
    document.getElementById('modalProductCategory').textContent = getCategoryName(product.category);
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductRating').innerHTML = `${getStars(product.rating)} <span>(${product.reviews} avaliações)</span>`;
    
    const originalPriceEl = document.getElementById('modalOriginalPrice');
    const currentPriceEl = document.getElementById('modalCurrentPrice');
    const discountEl = document.getElementById('modalDiscount');
    
    if (product.originalPrice) {
        originalPriceEl.textContent = `R$ ${product.originalPrice.toFixed(2).replace('.', ',')}`;
        originalPriceEl.style.display = 'inline';
        const discountPercent = Math.round((1 - product.price/product.originalPrice) * 100);
        discountEl.textContent = `-${discountPercent}%`;
        discountEl.style.display = 'inline';
    } else {
        originalPriceEl.style.display = 'none';
        discountEl.style.display = 'none';
    }
    currentPriceEl.textContent = `R$ ${product.price.toFixed(2).replace('.', ',')}`;

    // Descrição simulada
    document.getElementById('modalProductDescription').textContent = `Este ${product.name.toLowerCase()} é uma excelente escolha para quem busca qualidade e estilo. Perfeito para diversas ocasiões, este produto oferece conforto e elegância.`;

    // Configurar botão de adicionar ao carrinho
    const addToCartBtn = document.getElementById('modalAddToCart');
    addToCartBtn.onclick = function() {
        if (!selectedSize) {
            showNotification('Por favor, selecione um tamanho!');
            return;
        }
        addToCart(product.id, selectedSize, selectedColor);
    };

    // Abrir modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Notificação
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #333;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Newsletter
function initNewsletter() {
    const form = document.querySelector('.newsletter-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input').value;
        
        if (email) {
            showNotification('Obrigado! Você receberá nossas ofertas no e-mail: ' + email);
            form.querySelector('input').value = '';
        }
    });
}

// Adicionar animações CSS para notificações
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== RASTREAMENTO DE PEDIDOS ==========

function openTrackModal() {
    const modal = document.getElementById('trackModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeTrackModal() {
    const modal = document.getElementById('trackModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    const orderIdInput = document.getElementById('trackOrderId');
    const emailInput = document.getElementById('trackEmail');
    const resultDiv = document.getElementById('trackResult');
    if (orderIdInput) orderIdInput.value = '';
    if (emailInput) emailInput.value = '';
    if (resultDiv) resultDiv.style.display = 'none';
}

function trackOrder() {
    try {
        const orderIdInput = document.getElementById('trackOrderId');
        const emailInput = document.getElementById('trackEmail');
        const resultDiv = document.getElementById('trackResult');
        
        if (!orderIdInput || !emailInput || !resultDiv) {
            alert('Erro ao carregar elementos. Atualize a página.');
            return;
        }
        
        const orderId = orderIdInput.value.trim();
        const email = emailInput.value.trim();
        
        if (!orderId || !email) {
            alert('Preencha o ID do pedido e o email.');
            return;
        }
        
        // Buscar pedido
        const storedOrders = localStorage.getItem('lojael_orders');
        if (!storedOrders) {
            resultDiv.innerHTML = '<p style="color: #ff6b6b; text-align: center;">Nenhum pedido encontrado!</p>';
            resultDiv.style.display = 'block';
            return;
        }
        
        const orders = JSON.parse(storedOrders);
        const order = orders.find(function(o) {
            return o.id === orderId && o.customer && o.customer.email === email;
        });
        
        if (!order) {
            resultDiv.innerHTML = '<p style="color: #ff6b6b; text-align: center;">Pedido não encontrado! Verifique o ID e o email.</p>';
            resultDiv.style.display = 'block';
            return;
        }
        
        // Mostrar resultado
        const statusLabels = {
            'pending': 'Pendente',
            'processing': 'Processando',
            'shipped': 'Em Trânsito',
            'delivered': 'Entregue',
            'completed': 'Concluído',
            'cancelled': 'Cancelado'
        };
        
        const status = order.status || 'pending';
        const statusColor = status === 'cancelled' ? '#ff6b6b' : status === 'completed' ? '#4ecdc4' : '#45b7d1';
        
        resultDiv.innerHTML = '<div style="background: #f5f5f5; padding: 20px; border-radius: 8px;">' +
            '<h3 style="margin-top: 0;">Pedido ' + order.id + '</h3>' +
            '<p><strong>Cliente:</strong> ' + (order.customer ? order.customer.name : 'N/A') + '</p>' +
            '<p><strong>Data:</strong> ' + (order.date || 'N/A') + '</p>' +
            '<p><strong>Total:</strong> R$ ' + (order.total ? order.total.toFixed(2).replace('.', ',') : '0,00') + '</p>' +
            '<div style="margin-top: 15px; padding: 15px; background: ' + statusColor + '20; border-left: 4px solid ' + statusColor + ';">' +
            '<p style="margin: 0; font-size: 18px;"><strong>Status: ' + statusLabels[status] + '</strong></p></div></div>';
        resultDiv.style.display = 'block';
    } catch(e) {
        alert('Erro ao buscar pedido: ' + e.message);
    }
}

window.openTrackModal = openTrackModal;
window.closeTrackModal = closeTrackModal;
window.trackOrder = trackOrder;

// ==================== SISTEMA DE LOGIN ====================

function initLogin() {
    // Fechar modal ao clicar fora
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                closeLoginModal();
            }
        });
    }
    
    // Fechar menu do usuário ao clicar fora
    document.addEventListener('click', function(e) {
        const userDropdown = document.getElementById('userDropdown');
        const userMenu = document.getElementById('userMenu');
        if (userDropdown && userMenu && !userDropdown.contains(e.target)) {
            userMenu.classList.remove('active');
        }
    });
    
    // Máscara para telefone no cadastro
    const phoneInput = document.getElementById('registerPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.substring(0, 11);
            if (value.length > 10) {
                value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            } else if (value.length > 6) {
                value = value.replace(/(\d{2})(\d{4})/, '($1) $2');
            } else if (value.length > 2) {
                value = value.replace(/(\d{2})/, '($1) ');
            }
            e.target.value = value;
        });
    }
}

function toggleUserMenu() {
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.classList.toggle('active');
    }
}

function openLoginModal(tab = 'login') {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        switchLoginTab(tab);
    }
}

function closeLoginModal() {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function switchLoginTab(tab) {
    const tabs = document.querySelectorAll('.login-tab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'login') {
        tabs[0].classList.add('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    } else {
        tabs[1].classList.add('active');
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
    }
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Buscar usuários cadastrados
    const users = JSON.parse(localStorage.getItem('lojael_users') || '[]');
    
    // Verificar credenciais
    const user = users.find(function(u) {
        return u.email === email && u.password === password;
    });
    
    if (user) {
        // Login bem-sucedido
        currentUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        closeLoginModal();
        updateUserUI();
        showNotification('Bem-vindo, ' + currentUser.name + '!', 'success');
        
        // Limpar formulário
        document.getElementById('loginForm').reset();
    } else {
        // Verificar se é conta demo (admin)
        if (email === 'admin@lojael.com' && password === 'admin123') {
            currentUser = {
                id: 0,
                name: 'Administrador',
                email: email,
                phone: ''
            };
            
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            closeLoginModal();
            updateUserUI();
            showNotification('Bem-vindo, Administrador!', 'success');
            document.getElementById('loginForm').reset();
        } else {
            showNotification('E-mail ou senha incorretos!', 'error');
        }
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const phone = document.getElementById('registerPhone').value;
    
    // Validar senhas
    if (password !== confirmPassword) {
        showNotification('As senhas não coincidem!', 'error');
        return;
    }
    
    // Validar senha mínima
    if (password.length < 6) {
        showNotification('A senha deve ter pelo menos 6 caracteres!', 'error');
        return;
    }
    
    // Buscar usuários existentes
    const users = JSON.parse(localStorage.getItem('lojael_users') || '[]');
    
    // Verificar se e-mail já existe
    const emailExists = users.some(function(u) {
        return u.email === email;
    });
    
    if (emailExists) {
        showNotification('Este e-mail já está cadastrado!', 'error');
        return;
    }
    
    // Criar novo usuário
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        phone: phone,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('lojael_users', JSON.stringify(users));
    
    // Fazer login automático
    currentUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    closeLoginModal();
    updateUserUI();
    showNotification('Cadastro realizado com sucesso! Bem-vindo, ' + currentUser.name + '!', 'success');
    
    // Limpar formulário
    document.getElementById('registerForm').reset();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserUI();
    showNotification('Você foi desconectado com sucesso!', 'success');
}

function updateUserUI() {
    const userLabel = document.getElementById('userLabel');
    const loginMenuItem = document.getElementById('loginMenuItem');
    const registerMenuItem = document.getElementById('registerMenuItem');
    const myOrdersMenuItem = document.getElementById('myOrdersMenuItem');
    const myAccountMenuItem = document.getElementById('myAccountMenuItem');
    const logoutMenuItem = document.getElementById('logoutMenuItem');
    const logoutDivider = document.getElementById('logoutDivider');
    
    if (currentUser) {
        // Usuário logado
        userLabel.textContent = currentUser.name.split(' ')[0];
        
        loginMenuItem.style.display = 'none';
        registerMenuItem.style.display = 'none';
        myOrdersMenuItem.style.display = 'block';
        myAccountMenuItem.style.display = 'block';
        logoutMenuItem.style.display = 'block';
        logoutDivider.style.display = 'block';
    } else {
        // Usuário não logado
        userLabel.textContent = 'Entrar';
        
        loginMenuItem.style.display = 'block';
        registerMenuItem.style.display = 'block';
        myOrdersMenuItem.style.display = 'none';
        myAccountMenuItem.style.display = 'none';
        logoutMenuItem.style.display = 'none';
        logoutDivider.style.display = 'none';
    }
}

function showForgotPassword() {
    const email = document.getElementById('loginEmail').value;
    if (!email) {
        showNotification('Por favor, insira seu e-mail primeiro!', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('lojael_users') || '[]');
    const user = users.find(function(u) {
        return u.email === email;
    });
    
    if (user) {
        showNotification('Sua senha é: ' + user.password, 'success');
    } else {
        showNotification('E-mail não encontrado!', 'error');
    }
}

function loginWithGoogle() {
    showNotification('Login com Google em breve disponível!', 'error');
}

function loginWithFacebook() {
    showNotification('Login com Facebook em breve disponível!', 'error');
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    if (notification) {
        notification.textContent = message;
        notification.className = 'notification ' + type + ' show';
        
        setTimeout(function() {
            notification.classList.remove('show');
        }, 3000);
    }
}

// Exportar funções para o window
window.openLoginModal = openLoginModal;
window.closeLoginModal = closeLoginModal;
window.switchLoginTab = switchLoginTab;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.logout = logout;
window.toggleUserMenu = toggleUserMenu;
window.showForgotPassword = showForgotPassword;
window.loginWithGoogle = loginWithGoogle;
window.loginWithFacebook = loginWithFacebook;
window.openTrackModal = openTrackModal;
window.closeTrackModal = closeTrackModal;
window.trackOrder = trackOrder;
window.closeCartModal = closeCartModal;
window.closeFavoritesModal = closeFavoritesModal;
window.closeCheckoutModal = closeCheckoutModal;
window.addToCart = addToCart;
window.addToFavorites = addToFavorites;
window.openProductModal = openProductModal;
