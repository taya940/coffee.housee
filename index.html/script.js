// SCROLL ANIMATION
const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

cards.forEach(card => observer.observe(card));


// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});
// FILTER
const buttons = document.querySelectorAll('.filters button');
const cardsAll = document.querySelectorAll('.card');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {

        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        // ФИЛЬТРАЦИЯ
        cardsAll.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });

        // 👉 СКРОЛЛ ПО КАТЕГОРИИ
        if (filter === 'coffee') {
            document.getElementById('coffee').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        if (filter === 'food') {
            document.getElementById('food').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        if (filter === 'all') {
            document.getElementById('menu').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

    });
});
const cardsDrink = document.querySelectorAll('.drink-card');

cardsDrink.forEach(card => {

    const options = card.querySelector('.options');
    const priceEl = card.querySelector('.total-price');

    const sizes = card.querySelectorAll('.size');
    const milk = card.querySelectorAll('.milk-option');
    const syrup = card.querySelectorAll('.syrup-option');

    let currentSize = 'm';
    let milkPrice = 0;
    let syrupPrice = 0;

    // 👉 АККОРДЕОН (одна карточка)
    card.addEventListener('click', (e) => {

        if (e.target.closest('.options') || e.target.closest('.size')) return;

        cardsDrink.forEach(c => {
            if (c !== card) {
                c.querySelector('.options')?.classList.add('hidden');
            }
        });

        options.classList.toggle('hidden');
    });

    function getBasePrice() {
        return Number(card.dataset[currentSize]);
    }

    function updatePrice() {
        const total = getBasePrice() + milkPrice + syrupPrice;
        priceEl.textContent = total + " ₽";
    }

    // 👉 РАЗМЕР
    sizes.forEach(size => {
    size.addEventListener('click', () => {

        // убрать активность у всех
        sizes.forEach(s => {
            s.classList.remove('active');

            const liquid = s.querySelector('.liquid');
            liquid.classList.add('reset');

            // перезапуск анимации
            setTimeout(() => {
                liquid.classList.remove('reset');
            }, 10);
        });

        // активный размер
        size.classList.add('active');

        const liquid = size.querySelector('.liquid');

        // перезапуск анимации налива
        liquid.classList.add('reset');
        setTimeout(() => {
            liquid.classList.remove('reset');
        }, 10);

        currentSize = size.dataset.size;
        updatePrice();
    });
});
    // 👉 МОЛОКО
    milk.forEach(m => {
        m.addEventListener('click', () => {
            milk.forEach(x => x.classList.remove('active'));
            m.classList.add('active');

            milkPrice = Number(m.dataset.price);
            updatePrice();
        });
    });

    // 👉 СИРОП
    syrup.forEach(s => {
        s.addEventListener('click', () => {
            syrup.forEach(x => x.classList.remove('active'));
            s.classList.add('active');

            syrupPrice = Number(s.dataset.price);
            updatePrice();
        });
    });

});
/* о нас */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");

openBtn.onclick = () => {
    modal.style.display = "flex"; 
};

closeBtn.onclick = () => {
    modal.style.display = "none";
};

window.onclick = (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
};
