document.addEventListener('DOMContentLoaded', function () {

    // ---------- Mobile Navigation Toggle ----------
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('navbar__menu--open');

            // Animate hamburger icon
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('navbar__menu--open')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking a link
        const navLinks = navMenu.querySelectorAll('.navbar__link');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                navMenu.classList.remove('navbar__menu--open');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // ---------- Booking Form Handler ----------
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const nama = document.getElementById('nama').value;
            const telepon = document.getElementById('telepon').value;
            const dokter = document.getElementById('dokter');
            const dokterText = dokter.options[dokter.selectedIndex].text;
            const tanggal = document.getElementById('tanggal').value;
            const keluhan = document.getElementById('keluhan').value;

            // Format date for display
            const dateObj = new Date(tanggal);
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const formattedDate = dateObj.toLocaleDateString('id-ID', options);

            // Build WhatsApp message
            let waMessage = 'Halo Klinikkupro, saya ingin booking konsultasi.\n\n';
            waMessage += 'Nama: ' + nama + '\n';
            waMessage += 'No. HP: ' + telepon + '\n';
            waMessage += 'Dokter: ' + dokterText + '\n';
            waMessage += 'Tanggal: ' + formattedDate + '\n';
            if (keluhan) {
                waMessage += 'Keluhan: ' + keluhan + '\n';
            }
            waMessage += '\nMohon konfirmasi jadwalnya. Terima kasih!';

            const waUrl = 'https://wa.me/6281234567890?text=' + encodeURIComponent(waMessage);

            // Show confirmation
            const confirmed = confirm(
                'Booking Anda akan dikirim via WhatsApp:\n\n' +
                'Nama: ' + nama + '\n' +
                'Dokter: ' + dokterText + '\n' +
                'Tanggal: ' + formattedDate + '\n\n' +
                'Lanjutkan ke WhatsApp?'
            );

            if (confirmed) {
                window.open(waUrl, '_blank');
                bookingForm.reset();
            }
        });
    }

    // ---------- Contact Form Handler ----------
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const nama = document.getElementById('contact-nama').value;
            const email = document.getElementById('contact-email').value;
            const subjek = document.getElementById('contact-subjek');
            const subjekText = subjek.options[subjek.selectedIndex].text;
            const pesan = document.getElementById('contact-pesan').value;

            let waMessage = 'Halo Klinikkupro,\n\n';
            waMessage += 'Nama: ' + nama + '\n';
            waMessage += 'Email: ' + email + '\n';
            waMessage += 'Subjek: ' + subjekText + '\n';
            waMessage += 'Pesan: ' + pesan + '\n';
            waMessage += '\nTerima kasih!';

            const waUrl = 'https://wa.me/6281234567890?text=' + encodeURIComponent(waMessage);

            alert('Terima kasih, ' + nama + '! Pesan Anda akan dikirim via WhatsApp.');
            window.open(waUrl, '_blank');
            contactForm.reset();
        });
    }

    // ---------- Smooth Scroll for Anchor Links ----------
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ---------- Scroll Animations ----------
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Animate cards and sections on scroll
    const animatedElements = document.querySelectorAll(
        '.service-card, .testimonial-card, .doctor-card, .visi-misi__card, .contact-info__item'
    );

    animatedElements.forEach(function (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ---------- Set minimum date for booking ----------
    const tanggalInput = document.getElementById('tanggal');
    if (tanggalInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        tanggalInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);
    }

});