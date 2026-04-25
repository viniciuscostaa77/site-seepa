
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

// 2. ATUALIZAR LINK ATIVO NA NAVEGAÇÃO
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// 3. FILTRO DE PROJETOS
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('#projetos .card');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remover classe active de todos os botões
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Adicionar classe active ao botão clicado
        this.classList.add('active');
        
        // Mostrar todos os cards (por enquanto, sem filtro real)
        projectCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
                card.style.display = 'block';
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 100);
        });
    });
});

// 4. CONTADOR ANIMADO PARA ESTATÍSTICAS
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 50);
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(counter);
        }
        element.textContent = Math.floor(current);
    }, 50);
}

// Ativar contador quando a seção fica visível
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            
            // Encontrar números na seção de ações
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const numberText = stat.textContent.match(/\d+/)[0];
                const number = parseInt(numberText);
                animateCounter(stat, number);
            });
        }
    });
}, observerOptions);

const acaoSection = document.getElementById('acoes');
if (acaoSection) {
    observer.observe(acaoSection);
}

// 5. EFEITOS NOS CARDS
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
        this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });
});

// 6. EFEITOS NA GALERIA
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.filter = 'brightness(1.2)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.filter = 'brightness(1)';
    });
});

// 7. ADICIONAR TRANSIÇÕES SUAVES AOS ELEMENTOS
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar transição aos cards
    cards.forEach(card => {
        card.style.transition = 'all 0.3s ease';
    });
    
    // Adicionar transição aos itens da galeria
    galleryItems.forEach(item => {
        item.style.transition = 'all 0.3s ease';
    });
    
    // Adicionar transição aos botões de filtro
    filterButtons.forEach(btn => {
        btn.style.transition = 'all 0.3s ease';
    });
});

// 8. EFEITO DE HOVER NOS BOTÕES
const allButtons = document.querySelectorAll('.btn, .filter-btn');

allButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// 9. ADICIONAR CLASSE AO BOTÃO ATIVO DO FILTRO
filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
    });
});

// 10. SCROLL REVEAL - MOSTRAR ELEMENTOS CONFORME SCROLL
const revealElements = document.querySelectorAll('.card, .stat-card, .highlight');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(element => {
    element.style.opacity = '0';
    revealObserver.observe(element);
});

console.log('✓ Interatividades carregadas com sucesso!');
