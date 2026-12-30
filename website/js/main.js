/**
 * Sidewalk Stories LA - Main JavaScript
 * Handles mobile navigation, scroll effects, animated counters, and form interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const navbar = document.getElementById('navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const donateButtons = document.querySelectorAll('.donate-btn');
    const statNumbers = document.querySelectorAll('.stat-number');

    // Navbar scroll effect
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on load

    // Mobile navigation toggle
    function setMenuOpen(isOpen) {
        navMenu.classList.toggle('active', isOpen);
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

        const spans = navToggle.querySelectorAll('span');
        if (isOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            setMenuOpen(!navMenu.classList.contains('active'));
        });
    }

    // Close mobile menu when a link is clicked
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                setMenuOpen(false);
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu.classList.contains('active') &&
            !navMenu.contains(e.target) &&
            !navToggle.contains(e.target)) {
            setMenuOpen(false);
        }
    });

    // Giving: open the payment link if one is set, otherwise offer a prefilled email
    const giving = window.SSLA_DONATE_CONFIG || { links: {} };
    const giveEmail = giving.email || 'trevor@sidewalkstoriesla.org';
    let givePanel = null;
    const onlineGiving = Object.values(giving.links || {}).some(function(l) { return l.indexOf('https://') === 0; });
    document.querySelectorAll('[data-giving]').forEach(function(el) {
        el.hidden = (el.getAttribute('data-giving') === 'online') !== onlineGiving;
    });
    donateButtons.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            donateButtons.forEach(function(b) { b.setAttribute('aria-pressed', 'false'); });
            btn.setAttribute('aria-pressed', 'true');
            const amount = btn.getAttribute('data-amount');
            const link = (giving.links || {})[amount] || '';
            const other = amount === 'other';
            const gift = other ? 'a gift' : amount;
            if (!givePanel) {
                givePanel = document.createElement('div');
                givePanel.className = 'give-panel';
                givePanel.setAttribute('role', 'status');
                btn.closest('.donate-amounts').insertAdjacentElement('afterend', givePanel);
            }
            givePanel.textContent = '';
            const note = document.createElement('p');
            const action = document.createElement('a');
            action.className = 'btn btn-primary';
            if (link.indexOf('https://') === 0) {
                note.textContent = 'Thank you. Your ' + (other ? '' : amount + ' ') + 'gift is completed on our payment provider\'s secure page.';
                action.href = link;
                action.target = '_blank';
                action.rel = 'noopener';
                action.textContent = other ? 'Choose your amount' : 'Give ' + amount + ' now';
            } else {
                note.textContent = 'Thank you. Online payment is not set up yet, so nothing has been charged. Send us this short email and we will reply with how to give ' + gift + '. Our address: ' + giveEmail;
                action.href = 'mailto:' + giveEmail +
                    '?subject=' + encodeURIComponent('I would like to give ' + gift) +
                    '&body=' + encodeURIComponent('Hi Trevor,\n\nI would like to give ' + gift + ' to Sidewalk Stories LA. Please send me the details.\n\nMy name: ');
                action.textContent = other ? 'Email my pledge' : 'Email my ' + amount + ' pledge';
            }
            givePanel.appendChild(note);
            givePanel.appendChild(action);
        });
    });

    // Smooth scroll for anchor links (fallback for older browsers)
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navHeight = navbar ? navbar.offsetHeight : 0;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Animated Stat Counters
    function animateCounter(element, target, duration) {
        const hasPlus = target.includes('+');
        const hasComma = target.includes(',');
        const hasDollar = target.includes('$');
        const numericValue = parseInt(target.replace(/[^0-9]/g, ''), 10);

        let start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOut * numericValue);

            let display = current.toLocaleString();
            if (hasDollar) display = '$' + display;
            if (hasPlus && current >= numericValue) display = display + '+';
            element.textContent = display;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                let final = numericValue.toLocaleString();
                if (hasDollar) final = '$' + final;
                if (hasPlus) final = final + '+';
                element.textContent = final;
            }
        }

        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const target = entry.target.textContent.trim();
                entry.target.textContent = '0';
                entry.target.classList.add('counter');
                animateCounter(entry.target, target, 2000);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(function(stat) {
        counterObserver.observe(stat);
    });

    // Before/After Slider functionality
    const sliders = document.querySelectorAll('.before-after-slider');
    sliders.forEach(function(slider) {
        const afterImage = slider.querySelector('.after-image');
        const handle = slider.querySelector('.slider-handle');
        if (!afterImage || !handle) return;

        let isDragging = false;

        function updateSlider(clientX) {
            const rect = slider.getBoundingClientRect();
            let x = clientX - rect.left;
            x = Math.max(0, Math.min(x, rect.width));
            const percentage = (x / rect.width) * 100;
            afterImage.style.width = percentage + '%';
            handle.style.left = percentage + '%';
        }

        handle.addEventListener('mousedown', function() { isDragging = true; });
        document.addEventListener('mouseup', function() { isDragging = false; });
        document.addEventListener('mousemove', function(e) {
            if (isDragging) updateSlider(e.clientX);
        });

        handle.addEventListener('touchstart', function() { isDragging = true; });
        document.addEventListener('touchend', function() { isDragging = false; });
        document.addEventListener('touchmove', function(e) {
            if (isDragging && e.touches[0]) updateSlider(e.touches[0].clientX);
        });

        slider.addEventListener('click', function(e) {
            updateSlider(e.clientX);
        });
    });

    // Accessible FAQ accordion
    const faqButtons = document.querySelectorAll('.faq-question');
    faqButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const item = button.closest('.faq-item');
            if (!item) return;
            const isOpen = item.classList.toggle('active');
            button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    });

    // Content is intentionally visible by default. Scroll effects must never hide
    // essential copy or cards from users, print/PDF output, or full-page crawlers.
    // Keep motion optional and progressive rather than a rendering dependency.
});
