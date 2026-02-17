// Smooth Scroll para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animação de scroll para elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.menu-item').forEach(item => {
    observer.observe(item);
});

// Gerenciamento do Carrinho
let cartCount = 0;
let cartItems = [];

// Estrutura para armazenar itens do carrinho
function addToCart(productName, productPrice) {
    const price = parseFloat(productPrice.replace('R$ ', '').replace(',', '.'));
    cartItems.push({
        name: productName,
        price: price
    });
    cartCount++;
    updateCartCount();
    updateCartDisplay();
    showNotification(`✓ ${productName} adicionado ao carrinho!`);
}

function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// Botões de adicionar produto
document.querySelectorAll('.add-btn').forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.parentElement.querySelector('h3').textContent;
        const productPrice = this.parentElement.querySelector('.price').textContent;
        addToCart(productName, productPrice);
        
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
            // Abrir modal automaticamente após adicionar
            openCheckoutModal();
        }, 150);
    });
});

// Botão "Fazer Pedido"
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function() {
        if (this.textContent.includes('Fazer Pedido')) {
            if (cartItems.length === 0) {
                showNotification('Adicione items ao carrinho primeiro!');
                return;
            }
            openCheckoutModal();
        } else if (this.textContent.includes('Enviar')) {
            handleFormSubmit();
        }
    });
});

// Notificação flutuante
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(52, 152, 219, 0.4);
        animation: slideInDown 0.5s ease;
        z-index: 1000;
        font-weight: 500;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInUp 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 2000);
}

// Atualizar contador do carrinho
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

// Validação e envio do formulário
function handleFormSubmit() {
    const form = document.querySelector('.contact-form');
    const nome = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const mensagem = form.querySelector('textarea').value;
    
    if (nome && email && mensagem) {
        showNotification('✓ Mensagem enviada com sucesso!');
        form.reset();
    } else {
        showNotification('✗ Preencha todos os campos!');
    }
}

// Efeito de hover nos itens do menu
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Efeito de digitação no hero
const heroH1 = document.querySelector('.hero-content h1');
const originalText = heroH1.textContent;
heroH1.textContent = '';

let charIndex = 0;
function typeWriter() {
    if (charIndex < originalText.length) {
        heroH1.textContent += originalText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 50);
    }
}

// Iniciar animação quando página carregar
window.addEventListener('load', () => {
    typeWriter();
});

// Animação de scroll da navbar
let lastScroll = 0;
const navbar = document.querySelector('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    navbar.style.transition = 'transform 0.3s ease';
    lastScroll = currentScroll;
});

// Adicionar efeito de ripple nos botões
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: rippleEffect 0.6s ease-out;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Validação de email em tempo real
const emailInput = document.querySelector('input[type="email"]');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value);
        if (this.value && !isValid) {
            this.style.borderColor = '#e74c3c';
            this.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.1)';
        } else {
            this.style.borderColor = '#e0e0e0';
            this.style.boxShadow = 'none';
        }
    });
}

// Adicionar animação de ripple ao CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Filtro de categorias
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active de todos os botões
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Adiciona active ao botão clicado
        this.classList.add('active');
        
        const filterValue = this.getAttribute('data-filter');
        
        // Filtra os itens
        menuItems.forEach(item => {
            if (filterValue === 'todos') {
                item.style.display = 'flex';
                item.style.animation = 'slideInUp 0.4s ease';
            } else {
                if (item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'flex';
                    item.style.animation = 'slideInUp 0.4s ease';
                } else {
                    item.style.display = 'none';
                }
            }
        });
    });
});

// Log de interações
console.log('🚀 BurgerMax - Landing Page carregada com sucesso!');
console.log('✓ Todas as interatividades ativadas');

// ============= MODAL DE CHECKOUT =============

const modal = document.getElementById('checkout-modal');
const closeBtn = document.querySelector('.close-btn');
const cancelBtn = document.querySelector('.btn-cancel');
const confirmBtn = document.getElementById('confirm-order');

// Abrir modal
function openCheckoutModal() {
    modal.classList.add('active');
    updateCartDisplay();
    document.body.style.overflow = 'hidden';
    // Scroll suave para o topo da modal
    setTimeout(() => {
        const modalContent = modal.querySelector('.modal-content');
        modalContent.scrollTop = 0;
    }, 100);
}

// Fechar modal
function closeCheckoutModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Eventos de fechar
closeBtn.addEventListener('click', closeCheckoutModal);
cancelBtn.addEventListener('click', closeCheckoutModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeCheckoutModal();
});

// Atualizar exibição do carrinho
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    
    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Nenhum item no carrinho</p>';
        updateTotals(0);
        return;
    }
    
    let html = '';
    let subtotal = 0;
    
    cartItems.forEach((item, index) => {
        html += `
            <div class="cart-item">
                <span class="cart-item-name">${item.name}</span>
                <span class="cart-item-price">${item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                <button class="remove-item-btn" data-index="${index}" style="background: #e74c3c; color: white; border: none; padding: 0.3rem 0.6rem; border-radius: 5px; cursor: pointer; font-size: 0.8rem; transition: all 0.3s ease;">Remover</button>
            </div>
        `;
        subtotal += item.price;
    });
    
    cartItemsContainer.innerHTML = html;
    
    // Adicionar event listeners aos botões de remover
    document.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            removeFromCart(index);
        });
        btn.addEventListener('mouseover', function() {
            this.style.background = '#c0392b';
            this.style.transform = 'scale(1.05)';
        });
        btn.addEventListener('mouseout', function() {
            this.style.background = '#e74c3c';
            this.style.transform = 'scale(1)';
        });
    });
    
    updateTotals(subtotal);
}

// Remover item do carrinho
function removeFromCart(index) {
    if (index >= 0 && index < cartItems.length) {
        const removedItem = cartItems[index];
        cartItems.splice(index, 1);
        cartCount--;
        updateCartCount();
        updateCartDisplay();
        showNotification(`❌ ${removedItem.name} removido do carrinho`);
    }
}

// Atualizar totais
function updateTotals(subtotal) {
    const deliverySelect = document.querySelector('input[name="delivery"]:checked');
    const shippingCosts = {
        'normal': 5.00,
        'express': 12.00,
        'pickup': 0.00
    };
    
    const shippingCost = shippingCosts[deliverySelect.value] || 5.00;
    const total = subtotal + shippingCost;
    
    document.getElementById('subtotal').textContent = subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('shipping-cost').textContent = shippingCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('total').textContent = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('final-total').textContent = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Opções de entrega
document.querySelectorAll('input[name="delivery"]').forEach(radio => {
    radio.addEventListener('change', () => {
        const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
        updateTotals(subtotal);
    });
});

// Mostrar/Ocultar dados do cartão
document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.addEventListener('change', function() {
        const cardDetails = document.getElementById('card-details');
        const pixDetails = document.getElementById('pix-details');
        
        if (this.value === 'credit' || this.value === 'debit') {
            cardDetails.style.display = 'block';
            pixDetails.style.display = 'none';
        } else if (this.value === 'pix') {
            cardDetails.style.display = 'none';
            pixDetails.style.display = 'block';
        } else {
            cardDetails.style.display = 'none';
            pixDetails.style.display = 'none';
        }
    });
});

// Validar campos do formulário
function validateCheckoutForm() {
    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const email = document.getElementById('customer-email').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    const city = document.getElementById('customer-city').value.trim();
    const zip = document.getElementById('customer-zip').value.trim();
    
    if (!name || !phone || !email || !address || !city || !zip) {
        showNotification('⚠️ Por favor, preencha todos os campos obrigatórios');
        return false;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showNotification('⚠️ Email inválido');
        return false;
    }
    
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    if ((paymentMethod === 'credit' || paymentMethod === 'debit')) {
        const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
        const cardHolder = document.getElementById('card-holder').value.trim();
        const cardExpiry = document.getElementById('card-expiry').value.trim();
        const cardCvv = document.getElementById('card-cvv').value.trim();
        
        if (!cardNumber || !cardHolder || !cardExpiry || !cardCvv) {
            showNotification('⚠️ Por favor, preencha os dados do cartão');
            return false;
        }
        
        if (cardNumber.length !== 16) {
            showNotification('⚠️ Número do cartão deve ter 16 dígitos');
            return false;
        }
    }
    
    return true;
}

// Confirmar pedido
confirmBtn.addEventListener('click', () => {
    if (cartItems.length === 0) {
        showNotification('Carrinho vazio!');
        return;
    }
    
    if (!validateCheckoutForm()) {
        return;
    }
    
    const customerName = document.getElementById('customer-name').value;
    const deliveryMethod = document.querySelector('input[name="delivery"]:checked').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const total = document.getElementById('final-total').textContent;
    
    // Simular processamento
    confirmBtn.disabled = true;
    confirmBtn.textContent = 'Processando...';
    
    setTimeout(() => {
        showNotification(`✅ Pedido confirmado, ${customerName}! Total: ${total}`);
        
        // Limpar carrinho
        cartItems = [];
        cartCount = 0;
        updateCartCount();
        
        // Resetar formulário
        document.querySelector('.checkout-form').reset();
        
        // Fechar modal
        setTimeout(() => {
            closeCheckoutModal();
            confirmBtn.disabled = false;
            confirmBtn.textContent = 'Confirmar Pedido - ' + total;
        }, 1500);
    }, 2000);
});

// Clique no carrinho para abrir checkout
document.addEventListener('DOMContentLoaded', function() {
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            if (cartCount > 0) {
                openCheckoutModal();
            } else {
                showNotification('O carrinho está vazio!');
            }
        });
    }
});