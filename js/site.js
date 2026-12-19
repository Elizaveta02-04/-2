
/* JavaScript для сайта VoiceLab */


/* 1. Обработка кнопок количества */

document.addEventListener('click', function (e) {

    const button = e.target.closest('[data-qty]');

    if (button) {
        const input = button.parentElement.querySelector('input');

        if (input) {
            let value = parseInt(input.value || '1', 10);

            if (isNaN(value)) {
                value = 1;
            }

            input.value = Math.max(
                1,
                value + (button.dataset.qty === 'plus' ? 1 : -1)
            );
        }
    }

});


/* 2. Обработка формы записи VoiceLab */

document.querySelectorAll('form[data-demo-form]').forEach(function (form) {

    const message = form.querySelector('.form-message, .notice');
    const phone = form.querySelector('[name="phone"]');

    if (phone) {
        phone.addEventListener('input', function () {
            const digits = phone.value.replace(/\D/g, '');

            if (digits.length < 10 || digits.length > 15) {
                phone.setCustomValidity(
                    'Введите корректный номер телефона.'
                );
            } else {
                phone.setCustomValidity('');
            }
        });
    }

    form.addEventListener('submit', function (e) {

        e.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (phone) {
            const digits = phone.value.replace(/\D/g, '');

            if (digits.length < 10 || digits.length > 15) {
                phone.setCustomValidity(
                    'Введите корректный номер телефона.'
                );

                phone.reportValidity();
                phone.setCustomValidity('');
                return;
            }
        }

        if (message) {
            message.textContent =
                'Спасибо, ваша заявка отправлена! Скоро с вами свяжутся.';

            message.classList.add('visible');
            message.hidden = false;

            message.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }

    });

    form.addEventListener('input', function () {
        if (message) {
            message.classList.remove('visible');
            message.hidden = true;
        }
    });

    form.addEventListener('change', function () {
        if (message) {
            message.classList.remove('visible');
            message.hidden = true;
        }
    });

});


/* 3. Карусель на странице курсов */

const audienceSlider = document.querySelector('.audience-slider');

if (audienceSlider) {

    const slides = audienceSlider.querySelectorAll('.audience-slide');
    const dots = audienceSlider.querySelectorAll('.audience-dot');

    const prevButton = audienceSlider.querySelector('.audience-prev');
    const nextButton = audienceSlider.querySelector('.audience-next');

    let currentSlide = 0;

    function showSlide(index) {

        if (slides.length === 0 || dots.length !== slides.length) {
            return;
        }

        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');

    }

    if (prevButton && nextButton) {

        prevButton.addEventListener('click', function () {
            showSlide(currentSlide - 1);
        });

        nextButton.addEventListener('click', function () {
            showSlide(currentSlide + 1);
        });

    }

    dots.forEach(function (dot, index) {

        dot.addEventListener('click', function () {
            showSlide(index);
        });

    });

}
/* 4. Мобильное гамбургер-меню */

const menuToggle = document.querySelector('#menu-toggle');
const mobileMenu = document.querySelector('.menu');

if (menuToggle && mobileMenu) {

    // Закрываем меню после выбора пункта
    mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            menuToggle.checked = false;
        });
    });

    // Закрываем меню клавишей Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            menuToggle.checked = false;
        }
    });

    // Закрываем меню при переходе на компьютерную ширину
    window.addEventListener('resize', function () {
        if (window.innerWidth > 800) {
            menuToggle.checked = false;
        }
    });

}