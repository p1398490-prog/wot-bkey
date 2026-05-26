document.addEventListener("DOMContentLoaded", function () {
  if (typeof Swiper !== 'undefined') {
    const swiper = new Swiper('.swiper', {
      loop: true,
      spaceBetween: 24,
      centeredSlides: true,
      grabCursor: true,
      slidesPerView: 1,
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      speed: 800,
    });
  }

  // Загружает карточки классов с сервера и рендерит их (если API доступно)
  async function loadClasses() {
    try {
      const res = await fetch('/api/classes');
      if (!res.ok) throw new Error('API unavailable');
      const classes = await res.json();
      const grid = document.querySelector('.classes-grid');
      if (!grid) return;
      grid.innerHTML = classes.map(c => `
        <article class="card" data-id="${c.id}">
          <img src="${c.image}" alt="${c.title}">
          <div class="card-body">
            <h3>${c.title}</h3>
            <p>${c.description}</p>
          </div>
        </article>
      `).join('');

      // Подключаем открытие модалки к новым картинкам
      const cardImgs = grid.querySelectorAll('.card img');
      cardImgs.forEach(img => {
        img.addEventListener('click', function() {
          modal.style.display = 'block';
          modalImg.src = this.src;
          modalImg.alt = this.alt;
        });
      });
    } catch (err) {
      console.warn('Could not load classes from API:', err);
    }
  }

  loadClasses();

  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);

  const sections = document.querySelectorAll('.section, .history');
  sections.forEach(section => {
    observer.observe(section);
  });

  // Модальное окно для изображений
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const closeBtn = document.getElementsByClassName('close')[0];

  const images = document.querySelectorAll('.image img, .card img');
  images.forEach(img => {
    img.addEventListener('click', function() {
      modal.style.display = 'block';
      modalImg.src = this.src;
      modalImg.alt = this.alt;
    });
  });

  closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
  });

  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Закрытие модального окна по Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      modal.style.display = 'none';
    }
  });

  // Кнопка наверх
  const scrollToTopBtn = document.getElementById('scrollToTop');

  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.style.display = 'block';
    } else {
      scrollToTopBtn.style.display = 'none';
    }
  });

  scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});