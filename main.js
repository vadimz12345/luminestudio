document.addEventListener('DOMContentLoaded', () => {
    // 1. МОБИЛЬНОЕ МЕНЮ
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileNav = document.getElementById('mobileNav');

    if (mobileToggle && mobileNav) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mobileNav.classList.toggle('active');

            const isOpen = mobileNav.classList.contains('active');
            mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        const mobileLinks = mobileNav.querySelectorAll('a');

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 1023) {
                mobileToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // 2. ФИЛЬТРАЦИЯ ПОРТФОЛИО
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-item');

    if (filterBtns.length > 0 && projects.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                projects.forEach(project => {
                    if (filter === 'all' || project.getAttribute('data-category') === filter) {
                        project.classList.remove('hidden');
                        setTimeout(() => {
                            project.style.opacity = '1';
                        }, 50);
                    } else {
                        project.style.opacity = '0';
                        setTimeout(() => {
                            project.classList.add('hidden');
                        }, 300);
                    }
                });
            });
        });
    }

    // 3. FAQ
    const tabs = document.querySelectorAll('.faq-tab');
    const categories = document.querySelectorAll('.faq-category');
    const questions = document.querySelectorAll('.faq-question');

    if (tabs.length > 0 && categories.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                categories.forEach(c => c.classList.remove('active'));

                tab.classList.add('active');

                const target = document.getElementById(tab.getAttribute('data-target'));
                if (target) {
                    target.classList.add('active');
                }
            });
        });

        questions.forEach(question => {
            question.addEventListener('click', () => {
                const item = question.parentElement;
                const isActive = item.classList.contains('active');
                const currentCategory = item.parentElement;

                currentCategory.querySelectorAll('.faq-item').forEach(i => {
                    i.classList.remove('active');
                });

                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }
});