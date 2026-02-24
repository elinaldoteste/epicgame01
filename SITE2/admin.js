// Admin Dashboard - LOJAEL
// JavaScript funcionalidades do painel administrativo

document.addEventListener('DOMContentLoaded', function() {
    console.log('Admin carregado!');
    initSidebar();
    initNavigation();
    loadPedidos();
    loadProdutos();
    initModal();
    initSearch();
    
    // Atualização em tempo real - detecta novos pedidos
    window.addEventListener('storage', function(e) {
        if (e.key === 'lojael_orders') {
            console.log('Novo pedido detectado!');
            loadPedidos(); // Recarrega os pedidos
            showNotification('Novo pedido recebido!', 'success');
        }
    });
    
    // Polling a cada 5 segundos como backup
    setInterval(function() {
        loadPedidos();
    }, 5000);
    
    // Mostrar notificação
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'admin-notification ' + type;
        notification.innerHTML = `
            <i class="fas fa-bell"></i>
            <span>${message}</span>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4ecdc4' : '#45b7d1'};
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }
    
    // Debug: mostrar dados no localStorage
    const debugOrders = localStorage.getItem('lojael_orders');
    if (debugOrders) {
        const count = JSON.parse(debugOrders).length;
        console.log('Total de pedidos encontrados:', count);
    }
});

// Toggle Sidebar Mobile
function initSidebar() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.admin-sidebar');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }
    
    // Fechar sidebar ao clicar fora
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

// Navegação entre seções
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-section]');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = item.getAttribute('data-section');
            showSection(sectionId);
            
            // Atualizar item ativo
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

// Mostrar seção específica
function showSection(sectionId) {
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Fechar sidebar mobile após selecionar
    if (window.innerWidth <= 768) {
        document.querySelector('.admin-sidebar').classList.remove('active');
    }
}

// Dados de pedidos (simulado)
const pedidosData = [
    { id: '#1024', cliente: 'Maria Santos', data: '21/02/2026', valor: 'R$ 289,90', status: 'completed' },
    { id: '#1023', cliente: 'João Silva', data: '21/02/2026', valor: 'R$ 159,90', status: 'processing' },
    { id: '#1022', cliente: 'Ana Costa', data: '20/02/2026', valor: 'R$ 429,90', status: 'pending' },
    { id: '#1021', cliente: 'Pedro Oliveira', data: '20/02/2026', valor: 'R$ 89,90', status: 'completed' },
    { id: '#1020', cliente: 'Carla Rodrigues', data: '19/02/2026', valor: 'R$ 199,90', status: 'cancelled' },
    { id: '#1019', cliente: 'Lucas Martins', data: '19/02/2026', valor: 'R$ 349,90', status: 'completed' },
    { id: '#1018', cliente: 'Fernanda Lima', data: '18/02/2026', valor: 'R$ 179,90', status: 'processing' },
    { id: '#1017', cliente: 'Ricardo Alves', data: '18/02/2026', valor: 'R$ 219,90', status: 'completed' },
    { id: '#1016', cliente: 'Juliana Pereira', data: '17/02/2026', valor: 'R$ 459,90', status: 'pending' },
    { id: '#1015', cliente: 'Marcos Souza', data: '17/02/2026', valor: 'R$ 129,90', status: 'completed' }
];

// Carregar pedidos do localStorage ou usar dados de exemplo
function loadPedidos() {
    const tbody = document.getElementById('pedidos-body');
    if (!tbody) return;
    
    // Tentar carregar do localStorage
    let orders = [];
    try {
        const storedOrders = localStorage.getItem('lojael_orders');
        console.log('Dados no localStorage:', storedOrders);
        if (storedOrders) {
            orders = JSON.parse(storedOrders);
        }
    } catch (e) {
        console.log('Erro ao carregar pedidos:', e);
    }
    
    // Se não houver pedidos, usar dados de exemplo
    if (orders.length === 0) {
        console.log('Nenhum pedido encontrado, usando dados de exemplo');
        orders = pedidosData;
    } else {
        console.log('Pedidos carregados:', orders.length);
    }
    
    // Atualizar estatísticas
    updateDashboardStats(orders);
    
    // Atualizar gráfico de vendas
    updateSalesChart(orders);
    
    tbody.innerHTML = orders.map(pedido => `
        <tr>
            <td>${pedido.id}</td>
            <td>${pedido.customer?.name || pedido.cliente}</td>
            <td>${pedido.date || pedido.data}</td>
            <td>R$ ${(pedido.total || 0).toFixed(2).replace('.', ',')}</td>
            <td><span class="status-badge ${pedido.status || 'pending'}">${getStatusLabel(pedido.status || 'pending')}</span></td>
            <td>
                <button class="btn-icon" title="Visualizar" onclick="visualizarPedido('${pedido.id}')"><i class="fas fa-eye"></i></button>
                <button class="btn-icon" title="Editar Status" onclick="editarStatus('${pedido.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn-icon" title="Excluir" onclick="excluirPedido('${pedido.id}')" style="color: #ff6b6b;"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

// Atualizar gráfico de vendas dos últimos 7 dias
function updateSalesChart(orders) {
    const chartContainer = document.querySelector('.simple-chart');
    if (!chartContainer) return;
    
    // Calcular vendas por dia nos últimos 7 dias
    const salesByDay = [0, 0, 0, 0, 0, 0, 0]; // 7 dias
    const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    
    orders.forEach(order => {
        if (order.datetime) {
            const orderDate = new Date(order.datetime);
            const now = new Date();
            const diffDays = Math.floor((now - orderDate) / (1000 * 60 * 60 * 24));
            
            if (diffDays >= 0 && diffDays < 7) {
                // Últimos 7 dias (invertido: hoje é o último)
                const dayIndex = 6 - diffDays;
                salesByDay[dayIndex] += order.total || 0;
            }
        }
    });
    
    // Se não houver pedidos reais, usar dados de exemplo
    const maxSales = Math.max(...salesByDay, 1);
    const hasRealData = orders.some(o => o.datetime);
    
    const exampleSales = [2450, 3200, 1800, 3600, 2800, 2200, 3400];
    const salesData = hasRealData ? salesByDay : exampleSales;
    const maxValue = hasRealData ? Math.max(...salesData, 1) : 4000;
    
    chartContainer.innerHTML = salesData.map((sales, index) => {
        const height = Math.max((sales / maxValue) * 100, 10);
        return `<div class="chart-bar" style="height: ${height}%;" data-value="R$ ${sales.toLocaleString('pt-BR', {minimumFractionDigits: 2})}"></div>`;
    }).join('');
    
    // Atualizar labels dos dias
    const labelsContainer = document.querySelector('.chart-labels');
    if (labelsContainer) {
        const today = new Date();
        let labels = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            labels.push(dayNames[date.getDay()]);
        }
        labelsContainer.innerHTML = labels.map(day => `<span>${day}</span>`).join('');
    }
}

// Obter label do status
function getStatusLabel(status) {
    const labels = {
        'completed': 'Concluído',
        'processing': 'Processando',
        'shipped': 'Em Trânsito',
        'pending': 'Pendente',
        'cancelled': 'Cancelado'
    };
    return labels[status] || status;
}

// Dados de produtos (simulado)
const productsData = [
    { id: 1, nome: 'Vestido Floral Summer', preco: 'R$ 189,90', estoque: 25, categoria: 'feminino', imagem: 'fa-tshirt' },
    { id: 2, nome: 'Camiseta Básica Cotton', preco: 'R$ 59,90', estoque: 50, categoria: 'masculino', imagem: 'fa-tshirt' },
    { id: 3, nome: 'Bolsa Shoulder Bag', preco: 'R$ 149,90', estoque: 15, categoria: 'acessorios', imagem: 'fa-shopping-bag' },
    { id: 4, nome: 'Saia Plissada Midi', preco: 'R$ 129,90', estoque: 30, categoria: 'feminino', imagem: 'fa-tshirt' },
    { id: 5, nome: 'Calça Jeans Slim', preco: 'R$ 179,90', estoque: 20, categoria: 'masculino', imagem: 'fa-tshirt' },
    { id: 6, nome: 'Colar Dourado Love', preco: 'R$ 79,90', estoque: 40, categoria: 'acessorios', imagem: 'fa-gem' },
    { id: 7, nome: 'Blazer Elegance', preco: 'R$ 299,90', estoque: 10, categoria: 'feminino', imagem: 'fa-tshirt' },
    { id: 8, nome: 'Jaqueta Denim Jacket', preco: 'R$ 249,90', estoque: 18, categoria: 'masculino', imagem: 'fa-tshirt' }
];

// Carregar produtos no grid
function loadProdutos() {
    const grid = document.getElementById('produtos-grid');
    if (!grid) return;
    
    grid.innerHTML = productsData.map(produto => `
        <div class="product-card">
            <div class="product-image">
                <i class="fas ${produto.imagem}"></i>
            </div>
            <div class="product-details">
                <h4 class="product-name">${produto.nome}</h4>
                <div class="product-price">${produto.preco}</div>
                <div class="product-stock">Estoque: ${produto.estoque} unidades</div>
            </div>
        </div>
    `).join('');
}

// Funções de Modal
function initModal() {
    // Fechar modal ao clicar fora
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Inicializar busca
function initSearch() {
    const searchInputs = document.querySelectorAll('.search-box input, .search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            
            // Buscar em pedidos
            if (e.target.closest('.filters-bar')) {
                const section = e.target.closest('.admin-section');
                if (section && section.id === 'pedidos') {
                    filterPedidos(term);
                } else if (section && section.id === 'produtos') {
                    filterProdutos(term);
                } else if (section && section.id === 'clientes') {
                    filterClientes(term);
                }
            }
        });
    });
}

// Filtrar pedidos
function filterPedidos(term) {
    let orders = [];
    try {
        const storedOrders = localStorage.getItem('lojael_orders');
        if (storedOrders) {
            orders = JSON.parse(storedOrders);
        } else {
            orders = pedidosData;
        }
    } catch (e) {
        orders = pedidosData;
    }
    
    const filtered = orders.filter(p => 
        p.id.toLowerCase().includes(term) ||
        (p.customer?.name || p.cliente || '').toLowerCase().includes(term)
    );
    
    const tbody = document.getElementById('pedidos-body');
    if (tbody) {
        tbody.innerHTML = filtered.map(pedido => `
            <tr>
                <td>${pedido.id}</td>
                <td>${pedido.customer?.name || pedido.cliente}</td>
                <td>${pedido.date || pedido.data}</td>
                <td>R$ ${(pedido.total || 0).toFixed(2).replace('.', ',')}</td>
                <td><span class="status-badge ${pedido.status || 'pending'}">${getStatusLabel(pedido.status || 'pending')}</span></td>
                <td>
                    <button class="btn-icon" title="Visualizar" onclick="visualizarPedido('${pedido.id}')"><i class="fas fa-eye"></i></button>
                    <button class="btn-icon" title="Editar Status" onclick="editarStatus('${pedido.id}')"><i class="fas fa-edit"></i></button>
                    <button class="btn-icon" title="Excluir" onclick="excluirPedido('${pedido.id}')" style="color: #ff6b6b;"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
        
        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px;">Nenhum pedido encontrado</td></tr>';
        }
    }
}

// Filtrar produtos
function filterProdutos(term) {
    const filtered = productsData.filter(p => 
        p.nome.toLowerCase().includes(term) ||
        p.categoria.toLowerCase().includes(term)
    );
    
    const grid = document.getElementById('produtos-grid');
    if (grid) {
        grid.innerHTML = filtered.map(produto => `
            <div class="product-card">
                <div class="product-image">
                    <i class="fas ${produto.imagem}"></i>
                </div>
                <div class="product-details">
                    <h4 class="product-name">${produto.nome}</h4>
                    <div class="product-price">${produto.preco}</div>
                    <div class="product-stock">Estoque: ${produto.estoque} unidades</div>
                </div>
            </div>
        `).join('');
        
        if (filtered.length === 0) {
            grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 30px; color: #888;">Nenhum produto encontrado</p>';
        }
    }
}

// Filtrar clientes
function filterClientes(term) {
    const tbody = document.getElementById('clientes-body');
    if (!tbody) return;
    
    const clientes = [
        { id: '#001', nome: 'Maria Santos', email: 'maria@email.com', telefone: '(11) 99999-9999', total: 'R$ 1.250,00' },
        { id: '#002', nome: 'João Silva', email: 'joao@email.com', telefone: '(11) 98888-8888', total: 'R$ 890,00' },
        { id: '#003', nome: 'Ana Costa', email: 'ana@email.com', telefone: '(11) 97777-7777', total: 'R$ 1.450,00' },
        { id: '#004', nome: 'Pedro Oliveira', email: 'pedro@email.com', telefone: '(11) 96666-6666', total: 'R$ 680,00' }
    ];
    
    const filtered = clientes.filter(c => 
        c.nome.toLowerCase().includes(term) ||
        c.email.toLowerCase().includes(term)
    );
    
    tbody.innerHTML = filtered.map(cliente => `
        <tr>
            <td>${cliente.id}</td>
            <td>${cliente.nome}</td>
            <td>${cliente.email}</td>
            <td>${cliente.telefone}</td>
            <td>${cliente.total}</td>
            <td>
                <button class="btn-icon"><i class="fas fa-eye"></i></button>
                <button class="btn-icon"><i class="fas fa-edit"></i></button>
            </td>
        </tr>
    `).join('');
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px;">Nenhum cliente encontrado</td></tr>';
    }
}

// Funções utilitárias para botões
function editarItem(id) {
    console.log('Editar item:', id);
    // Implementar lógica de edição
}

function excluirItem(id) {
    if (confirm('Tem certeza que deseja excluir este item?')) {
        console.log('Excluir item:', id);
        // Implementar lógica de exclusão
    }
}

function visualizarItem(id) {
    console.log('Visualizar item:', id);
    // Implementar lógica de visualização
}

// Atualizar estatísticas do dashboard com dados reais
function updateDashboardStats(orders = null) {
    let allOrders = orders;
    let isRealData = false;
    
    if (!allOrders) {
        try {
            const storedOrders = localStorage.getItem('lojael_orders');
            if (storedOrders) {
                const parsed = JSON.parse(storedOrders);
                if (parsed.length > 0) {
                    allOrders = parsed;
                    isRealData = true;
                }
            }
        } catch (e) {
            allOrders = [];
        }
    } else if (orders.length > 0 && orders[0].customer) {
        isRealData = true;
    }
    
    // Calcular estatísticas
    const totalPedidos = allOrders.length;
    const faturamento = allOrders.reduce((sum, order) => sum + (order.total || 0), 0);
    
    // Contar produtos únicos vendidos
    const uniqueProducts = new Set();
    allOrders.forEach(order => {
        if (order.items) {
            order.items.forEach(item => uniqueProducts.add(item.id));
        }
    });
    const produtos = isRealData ? uniqueProducts.size : productsData.length;
    
    // Contar clientes únicos
    const uniqueCustomers = new Set();
    allOrders.forEach(order => {
        if (order.customer?.email) {
            uniqueCustomers.add(order.customer.email);
        }
    });
    const clientes = isRealData ? uniqueCustomers.size : 10;
    
    // Atualizar valores na DOM
    const totalPedidosEl = document.getElementById('total-pedidos');
    const faturamentoEl = document.getElementById('faturamento');
    const totalProdutosEl = document.getElementById('total-produtos');
    const totalClientesEl = document.getElementById('total-clientes');
    
    if (totalPedidosEl) totalPedidosEl.textContent = totalPedidos;
    if (faturamentoEl) faturamentoEl.textContent = 'R$ ' + faturamento.toLocaleString('pt-BR', {minimumFractionDigits: 2});
    if (totalProdutosEl) totalProdutosEl.textContent = produtos;
    if (totalClientesEl) totalClientesEl.textContent = clientes;
    
    // Atualizar badge de pedidos
    const pedidosBadge = document.getElementById('pedidos-badge');
    if (pedidosBadge) {
        pedidosBadge.textContent = totalPedidos;
    }
}

// Exportar funções para uso global
window.showSection = showSection;
window.openModal = openModal;
window.closeModal = closeModal;
window.editarItem = editarItem;
window.excluirItem = excluirItem;
window.visualizarItem = visualizarItem;
window.visualizarPedido = visualizarPedido;
window.editarStatus = editarStatus;
window.atualizarStatus = atualizarStatus;
window.excluirPedido = excluirPedido;
window.showNotification = showNotification;

// Visualizar detalhes do pedido
function visualizarPedido(orderId) {
    const orders = JSON.parse(localStorage.getItem('lojael_orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    
    if (order) {
        let itemsList = '';
        order.items.forEach(item => {
            itemsList += `<li>${item.name} - Qtd: ${item.quantity} - R$ ${item.price.toFixed(2).replace('.', ',')}</li>`;
        });
        
        alert(`PEDIDO ${order.id}\n\nCliente: ${order.customer?.name || 'N/A'}\nEmail: ${order.customer?.email || 'N/A'}\nTelefone: ${order.customer?.phone || 'N/A'}\n\nEndereço: ${order.address?.address || 'N/A'}, ${order.address?.number || 'N/A'}\n${order.address?.city || 'N/A'} - ${order.address?.state || 'N/A'}\n\nProdutos:\n${itemsList}\n\nTotal: R$ ${order.total.toFixed(2).replace('.', ',')}\nStatus: ${getStatusLabel(order.status)}`);
    } else {
        alert('Pedido não encontrado');
    }
}

// Editar status do pedido - menu de opções
function editarStatus(orderId) {
    const orders = JSON.parse(localStorage.getItem('lojael_orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
        alert('Pedido não encontrado');
        return;
    }
    
    const opcao = prompt('Escolha uma opção:\n1 - Confirmar Pedido\n2 - Processando\n3 - Em Trânsito (Enviado)\n4 - Entregue\n5 - Cancelar Pedido\n6 - Excluir Pedido');
    
    if (opcao === '1') {
        atualizarStatus(orderId, 'processing');
    } else if (opcao === '2') {
        atualizarStatus(orderId, 'processing');
    } else if (opcao === '3') {
        atualizarStatus(orderId, 'shipped');
    } else if (opcao === '4') {
        atualizarStatus(orderId, 'completed');
    } else if (opcao === '5') {
        atualizarStatus(orderId, 'cancelled');
    } else if (opcao === '6') {
        excluirPedido(orderId);
    } else if (opcao !== null) {
        alert('Opção inválida!');
    }
}

// Atualizar status do pedido
function atualizarStatus(orderId, status) {
    const orders = JSON.parse(localStorage.getItem('lojael_orders') || '[]');
    const orderIndex = orders.findIndex(o => o.id === orderId);
    
    if (orderIndex !== -1) {
        orders[orderIndex].status = status;
        localStorage.setItem('lojael_orders', JSON.stringify(orders));
        loadPedidos(); // Recarregar tabela
        alert('Status atualizado para: ' + getStatusLabel(status));
    } else {
        alert('Pedido não encontrado');
    }
}

// Excluir pedido
function excluirPedido(orderId) {
    if (confirm('Tem certeza que deseja excluir este pedido?')) {
        const orders = JSON.parse(localStorage.getItem('lojael_orders') || '[]');
        const filteredOrders = orders.filter(o => o.id !== orderId);
        localStorage.setItem('lojael_orders', JSON.stringify(filteredOrders));
        loadPedidos();
        alert('Pedido excluído!');
    }
}
