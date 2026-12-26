document.addEventListener('DOMContentLoaded', () => {
  /*1. МОБИЛЬНОЕ МЕНЮ И ВЫПАДАЮЩИЙ СПИСОК*/
  const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');
  const dropdownItem = document.querySelector('.nav__item--dropdown');
  const dropdownToggle = document.querySelector('.nav__dropdown-toggle');

  // Открытие / закрытие бургер-меню
  burgerBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    burgerBtn.classList.toggle('is-active', isOpen);
    burgerBtn.setAttribute('aria-expanded', isOpen);
  });

  // Раскрытие подменю на мобильных устройствах по клику
  dropdownToggle.addEventListener('click', () => {
    if (window.innerWidth < 1024) {
      const isExpanded = dropdownItem.classList.toggle('is-open');
      dropdownToggle.setAttribute('aria-expanded', isExpanded);
    }
  });

  // Закрытие мобильного меню при переходе по якорной ссылке
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      burgerBtn.classList.remove('is-active');
      burgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /*2. ИНТЕРАКТИВНЫЙ СЛАЙДЕР*/
  const track = document.getElementById('sliderTrack');
  const slides = Array.from(track.children);
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const dotsContainer = document.getElementById('sliderDots');

  let currentIndex = 0;

  function getVisibleSlides() {
    return window.innerWidth >= 768 ? 2 : 1;
  }

  function getMaxIndex() {
    return Math.max(0, slides.length - getVisibleSlides());
  }

  function renderDots() {
    dotsContainer.innerHTML = '';
    const count = getMaxIndex() + 1;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === currentIndex ? ' is-active' : '');
      dot.setAttribute('aria-label', `Слайд ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateSlider() {
    const slideWidth = slides[0].getBoundingClientRect().width;
    const gap = 20;
    track.style.transform = `translateX(-${currentIndex * (slideWidth + gap)}px)`;

    const dots = dotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === currentIndex);
    });
  }

  function goToSlide(index) {
    const maxIndex = getMaxIndex();
    if (index < 0) {
      currentIndex = maxIndex;
    } else if (index > maxIndex) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }
    updateSlider();
  }

  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  window.addEventListener('resize', () => {
    if (currentIndex > getMaxIndex()) {
      currentIndex = getMaxIndex();
    }
    renderDots();
    updateSlider();
  });

  renderDots();
  updateSlider();

  /*3. АСИНХРОННАЯ ОТПРАВКА ФОРМЫ (AJAX / FETCH)*/
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const endpoint = contactForm.dataset.endpoint;
    const formData = new FormData(contactForm);

    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';
    formStatus.className = 'form__status';
    formStatus.textContent = '';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        formStatus.textContent = 'Спасибо! Ваша заявка успешно отправлена.';
        formStatus.classList.add('is-success');
        contactForm.reset();
      } else {
        throw new Error('Ошибка сервера при отправке формы');
      }
    } catch (error) {
      formStatus.textContent = 'Не удалось отправить заявку. Проверьте URL сервиса форм или подключение к сети.';
      formStatus.classList.add('is-error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Отправить заявку';
    }
  });
});
