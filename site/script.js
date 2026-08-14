// ============================================
// 1. ПЛАВНЫЙ СКРОЛЛ ПО МЕНЮ
// ============================================
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// 2. КНОПКА "НАВЕРХ" (появляется при скролле)
// ============================================
// Создаём кнопку
const scrollBtn = document.createElement('button');
scrollBtn.textContent = '⬆ Наверх';
scrollBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background-color: #ff6b6b;
    color: white;
    border: none;
    padding: 14px 24px;
    border-radius: 30px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
    transition: all 0.3s;
    display: none;
    z-index: 999;
`;

// Добавляем кнопку на страницу
document.body.appendChild(scrollBtn);

// Показываем кнопку, когда прокрутили вниз на 300px
window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        scrollBtn.style.display = 'block';
    } else {
        scrollBtn.style.display = 'none';
    }
});

// При клике — плавно поднимаемся наверх
scrollBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// 3. АНИМАЦИЯ ПОЯВЛЕНИЯ БЛОКОВ ПРИ СКРОЛЛЕ
// ============================================
// Выбираем все секции и элементы портфолио
const animatedElements = document.querySelectorAll('section, .portfolio-item');

// Создаём наблюдатель за появлением элементов
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.15
});

// Добавляем начальные стили и запускаем наблюдение
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.7s ease';
    observer.observe(el);
});

// ============================================
// 4. КОНТАКТЫ — КОПИРОВАНИЕ EMAIL ПО КЛИКУ
// ============================================
const emailElement = document.querySelector('#contacts p:first-child');
if (emailElement) {
    emailElement.style.cursor = 'pointer';
    emailElement.addEventListener('click', function() {
        const email = this.textContent.replace('📧 Email: ', '');
        navigator.clipboard.writeText(email).then(() => {
            // Показываем уведомление
            const toast = document.createElement('div');
            toast.textContent = '✅ Email скопирован!';
            toast.style.cssText = `
                position: fixed;
                top: 30px;
                left: 50%;
                transform: translateX(-50%);
                background-color: #ff6b6b;
                color: white;
                padding: 14px 28px;
                border-radius: 12px;
                font-size: 18px;
                font-weight: bold;
                box-shadow: 0 4px 20px rgba(255,107,107,0.4);
                z-index: 9999;
                animation: fadeInOut 2s forwards;
            `;

            // Добавляем анимацию через CSS
            const styleSheet = document.createElement('style');
            styleSheet.textContent = `
                @keyframes fadeInOut {
                    0% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
                    15% { opacity: 1; transform: translateX(-50%) translateY(0); }
                    85% { opacity: 1; transform: translateX(-50%) translateY(0); }
                    100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
                }
            `;
            document.head.appendChild(styleSheet);

            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 2500);
        });
    });
}

// ============================================
// 5. ГОД В ПОДВАЛЕ АВТОМАТИЧЕСКИ
// ============================================
const footer = document.querySelector('footer p');
if (footer) {
    const currentYear = new Date().getFullYear();
    footer.textContent = `© ${currentYear} Аня. Сделано с ❤️`;
}

// ============================================
// 6. ПРИВЕТСТВИЕ В КОНСОЛЬ (для профи)
// ============================================
console.log('🎬 Сайт Ани — Видеомонтажера!');
console.log('💼 Опыт: 3 месяца');
console.log('🛠️ Premiere Pro + After Effects');