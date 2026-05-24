/*!
 * ═══════════════════════════════════════════════════════════════════
 *   YK Enterprise Business Template · © 2026 · YK-ENTERPRISE-2026-TEMPLATE-v1.0
 *   Website design and build credited to YK.
 *   Vanilla JS, zero dependencies.
 *   See LICENSE for terms.
 * ═══════════════════════════════════════════════════════════════════
 */
(function () {
    'use strict';

    /* ─── Helpers ────────────────────────────────────────────────── */
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ─── Console signature ──────────────────────────────────────── */
    const printSignature = () => {
        const styles = {
            heading: 'font-size:18px;font-weight:700;color:#4f46e5;padding:6px 0;',
            body: 'font-size:12px;color:#64748b;line-height:1.5;',
        };
        console.log('%cYK Enterprise — Built for modern teams', styles.heading);
        console.log('%cWebsite design and build by YK.\nSignature: YK-ENTERPRISE-2026-TEMPLATE-v1.0\nInterested in working together? hello@ykenterprise.example', styles.body);
    };
    printSignature();

    /* ─── Theme Toggle ───────────────────────────────────────────── */
    const themeToggle = $('#theme-toggle');
    const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        try { localStorage.setItem('yk-enterprise-theme', theme); } catch (e) {}
    };

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            setTheme(current === 'dark' ? 'light' : 'dark');
        });
    }

    // Sync if system theme changes while user hasn't picked one manually.
    try {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        mq.addEventListener && mq.addEventListener('change', (e) => {
            if (!localStorage.getItem('yk-enterprise-theme')) {
                setTheme(e.matches ? 'dark' : 'light');
            }
        });
    } catch (e) {}

    /* ─── Announcement Bar Dismiss ───────────────────────────────── */
    const announcement = $('#announcement');
    const announcementClose = $('#announcement-close');

    if (announcement && announcementClose) {
        try {
            if (localStorage.getItem('yk-enterprise-announcement-dismissed') === '1') {
                announcement.classList.add('dismissed');
            }
        } catch (e) {}

        announcementClose.addEventListener('click', () => {
            announcement.classList.add('dismissed');
            try { localStorage.setItem('yk-enterprise-announcement-dismissed', '1'); } catch (e) {}
        });
    }

    /* ─── Mobile Menu ────────────────────────────────────────────── */
    const menuToggle = $('#menu-toggle');
    const navLinks = $('#nav-links');

    if (menuToggle && navLinks) {
        const toggleMenu = (force) => {
            const willOpen = typeof force === 'boolean' ? force : !navLinks.classList.contains('open');
            navLinks.classList.toggle('open', willOpen);
            menuToggle.classList.toggle('active', willOpen);
            menuToggle.setAttribute('aria-expanded', String(willOpen));
            document.body.style.overflow = willOpen ? 'hidden' : '';
        };

        menuToggle.addEventListener('click', () => toggleMenu());

        $$('.nav-link', navLinks).forEach((link) => {
            link.addEventListener('click', () => toggleMenu(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('open')) toggleMenu(false);
        });
    }

    /* ─── Navbar scroll state + active link ──────────────────────── */
    const navbar = $('#navbar');
    const sections = $$('section[id]');
    const navItems = $$('.nav-link');

    const handleScroll = () => {
        const y = window.scrollY;
        if (navbar) navbar.classList.toggle('scrolled', y > 4);

        const fromTop = y + 120;
        let activeId = sections[0] ? sections[0].id : null;
        sections.forEach((sec) => { if (sec.offsetTop <= fromTop) activeId = sec.id; });

        navItems.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === '#' + activeId);
        });
    };

    let scrollTicking = false;
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(() => { handleScroll(); scrollTicking = false; });
            scrollTicking = true;
        }
    }, { passive: true });

    /* ─── Reveal on scroll ───────────────────────────────────────── */
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, idx) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), idx * 50);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        $$('.reveal').forEach((el) => revealObserver.observe(el));
    } else {
        $$('.reveal').forEach((el) => el.classList.add('visible'));
    }

    /* ─── Animated counters ──────────────────────────────────────── */
    const formatNumber = (n, isDecimal) => {
        if (isDecimal) return n.toFixed(2);
        const rounded = Math.round(n);
        return rounded >= 1000 ? rounded.toLocaleString('en-US') : String(rounded);
    };

    const animateCounter = (el) => {
        const target = parseFloat(el.dataset.target);
        if (Number.isNaN(target)) return;
        const isDecimal = String(el.dataset.target).includes('.');
        const duration = 1800;
        const start = performance.now();

        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = formatNumber(target * eased, isDecimal);
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = formatNumber(target, isDecimal);
        };
        requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.4 });

        $$('[data-target]').forEach((el) => counterObserver.observe(el));
    } else {
        $$('[data-target]').forEach((el) => { el.textContent = el.dataset.target; });
    }

    /* ─── Showcase tabs ──────────────────────────────────────────── */
    const tabButtons = $$('.tab[data-tab]');
    const panels = $$('.panel');

    const activateTab = (tabName, focus) => {
        tabButtons.forEach((btn) => {
            const isActive = btn.dataset.tab === tabName;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', String(isActive));
            btn.tabIndex = isActive ? 0 : -1;
            if (isActive && focus) btn.focus();
        });
        panels.forEach((panel) => {
            const isMatch = panel.id === `panel-${tabName}`;
            panel.classList.toggle('active', isMatch);
            if (isMatch) panel.removeAttribute('hidden');
            else panel.setAttribute('hidden', '');
        });
    };

    tabButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => activateTab(btn.dataset.tab));
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const dir = e.key === 'ArrowRight' ? 1 : -1;
                const next = tabButtons[(idx + dir + tabButtons.length) % tabButtons.length];
                activateTab(next.dataset.tab, true);
            }
        });
    });

    /* ─── Pricing toggle ─────────────────────────────────────────── */
    const pricingButtons = $$('.pricing-toggle-btn');
    const priceNums = $$('.price-num');

    const switchPricingCycle = (cycle) => {
        pricingButtons.forEach((btn) => {
            const isActive = btn.dataset.cycle === cycle;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });
        priceNums.forEach((el) => {
            const value = cycle === 'annual' ? el.dataset.annual : el.dataset.monthly;
            if (value) el.textContent = value;
        });
    };

    pricingButtons.forEach((btn) => {
        btn.addEventListener('click', () => switchPricingCycle(btn.dataset.cycle));
    });

    /* ─── FAQ — single-open accordion ────────────────────────────── */
    const faqItems = $$('.faq-item');
    faqItems.forEach((item) => {
        item.addEventListener('toggle', () => {
            if (item.open) {
                faqItems.forEach((other) => {
                    if (other !== item && other.open) other.open = false;
                });
            }
        });
    });

    /* ─── Smooth anchor scroll ───────────────────────────────────── */
    $$('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            const id = link.getAttribute('href');
            if (!id || id === '#') return;
            const target = $(id);
            if (target) {
                e.preventDefault();
                const offset = target.getBoundingClientRect().top + window.scrollY - 88;
                window.scrollTo({ top: offset, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
        });
    });

    /* ─── Newsletter form ────────────────────────────────────────── */
    const newsletter = $('#newsletter');
    const newsletterStatus = $('#newsletter-status');

    if (newsletter) {
        newsletter.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = $('#newsletter-email').value.trim();

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                newsletterStatus.textContent = 'Please enter a valid email address.';
                newsletterStatus.className = 'newsletter-status error';
                return;
            }

            newsletterStatus.textContent = 'Subscribing…';
            newsletterStatus.className = 'newsletter-status';

            // Demo: simulate submit. Hook up to Mailchimp, ConvertKit, etc.
            setTimeout(() => {
                newsletterStatus.textContent = 'Thanks — you\'re on the list.';
                newsletterStatus.className = 'newsletter-status success';
                newsletter.reset();
                setTimeout(() => {
                    newsletterStatus.textContent = '';
                    newsletterStatus.className = 'newsletter-status';
                }, 4000);
            }, 800);
        });
    }

    /* ─── Footer year ────────────────────────────────────────────── */
    const yearEl = $('#footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* ─── Initial sync ───────────────────────────────────────────── */
    handleScroll();
})();
