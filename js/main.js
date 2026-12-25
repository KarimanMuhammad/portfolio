/* ==========================================================================
   Kariman Abdelmajed — Portfolio Interactions (Vanilla JavaScript)
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Verified Project Screenshot Galleries ---------- */
  const GALLERIES = {
    manufacturing: {
      projectTitle: 'Manufacturing Efficiency Analytics & Decision Support',
      matte: false,
      slides: [
        {
          src: 'assets/projects/manufacturing/dashboard_01.png',
          label: 'Executive Overview',
          caption: 'View 1 of 4 — Executive Overview: 14M good items, 6.73M kWh total energy, 29 immediate investigations, and 54.00% immediate-priority energy share.',
          alt: 'Power BI Executive Overview dashboard showing production volume, total energy consumption, energy intensity, unplanned downtime, and investigation signals'
        },
        {
          src: 'assets/projects/manufacturing/dashboard_02.jpg',
          label: 'Production Performance',
          caption: 'View 2 of 4 — Production Performance: Operating behavior map across shifts, product-level reject rate (0.81%), and cycle time deviation (4.7).',
          alt: 'Power BI Production Performance dashboard displaying an operating behavior scatter map, product shift matrix, and reject rate chart'
        },
        {
          src: 'assets/projects/manufacturing/dashboard_03.jpg',
          label: 'Investigation Priorities',
          caption: 'View 3 of 4 — Efficiency & Investigation Priorities: Recurrence × Impact priority matrix highlighting 29 immediate and 33 high-priority opportunities.',
          alt: 'Power BI Efficiency and Investigation Priorities dashboard featuring a Recurrence by Impact priority matrix and excess energy by priority chart'
        },
        {
          src: 'assets/projects/manufacturing/dashboard_04.jpg',
          label: 'Investigation Evidence',
          caption: 'View 4 of 4 — Investigation Evidence: Actual vs. expected energy drill-through over time, gap variance, and downtime evidence by reason.',
          alt: 'Power BI Investigation Evidence drill-through page comparing actual versus expected energy over time with downtime evidence by reason'
        }
      ]
    },
    dataco: {
      projectTitle: 'DataCo Smart Supply Chain Analytics',
      matte: false,
      slides: [
        {
          src: 'assets/projects/dataco/overview.png',
          label: 'Overview',
          caption: 'Page 1 of 5 — Executive Overview: 36.78M total sales, 3.97M recorded profit, 10.78% profit margin, and 45.18% on-time delivery rate.',
          alt: 'DataCo Power BI Executive Overview page displaying total sales, profit, margin, monthly sales trend, delivery reliability, and market contribution'
        },
        {
          src: 'assets/projects/dataco/product-performance.png',
          label: 'Product Performance',
          caption: 'Page 2 of 5 — Product Performance: Category and product-level sales vs. profitability comparisons across 118 products.',
          alt: 'DataCo Power BI Product Performance page showing top revenue products and profitability comparisons'
        },
        {
          src: 'assets/projects/dataco/customer-market.png',
          label: 'Customer & Market',
          caption: 'Page 3 of 5 — Customer & Market Analysis: Ordering patterns across 20,652 customers and regional market performance.',
          alt: 'DataCo Power BI Customer and Market Analysis page visualizing regional sales, profit, and customer behavior'
        },
        {
          src: 'assets/projects/dataco/shipping-delivery.png',
          label: 'Shipping & Delivery',
          caption: 'Page 4 of 5 — Shipping & Delivery Performance: Delay risk indicators and shipping mode reliability analysis.',
          alt: 'DataCo Power BI Shipping and Delivery Performance page comparing shipping modes and delivery delay rates'
        },
        {
          src: 'assets/projects/dataco/business-insights.png',
          label: 'Insights & Recs',
          caption: 'Page 5 of 5 — Business Insights & Recommendations: 54.82% late rate, lowest-margin market (Pacific Asia, 10.37%), and prioritized actions.',
          alt: 'DataCo Power BI Business Insights and Recommendations page summarizing delivery delays, margin gaps, and recommended actions'
        }
      ]
    },
    rfm: {
      projectTitle: 'Customer Segmentation Using RFM & K-Means',
      matte: true,
      slides: [
        {
          src: 'assets/projects/rfm/01_distribution.png',
          label: 'Distribution',
          caption: 'Chart 1 of 5 — Customer Distribution by Segment: Occasional is the largest group (1,210 customers, 60.5%), followed by At Risk (20.9%).',
          alt: 'Bar chart showing customer counts across VIP, Regular, Occasional, and At Risk segments'
        },
        {
          src: 'assets/projects/rfm/02_avg_monetary.png',
          label: 'Avg Monetary',
          caption: 'Chart 2 of 5 — Average Monetary Value by Segment: Highlights the significantly higher spending value of the 46 VIP customers.',
          alt: 'Bar chart comparing average monetary spending value across the four customer segments'
        },
        {
          src: 'assets/projects/rfm/03_freq_vs_monetary.png',
          label: 'Freq vs Monetary',
          caption: 'Chart 3 of 5 — Frequency vs. Monetary: Higher purchasing frequency aligns closely with greater customer spend.',
          alt: 'Scatter plot mapping purchase frequency against monetary value colored by customer segment'
        },
        {
          src: 'assets/projects/rfm/04_recency_vs_freq.png',
          label: 'Recency vs Freq',
          caption: 'Chart 4 of 5 — Recency vs. Frequency: Separates actively engaged repeat buyers from At Risk customers requiring reactivation.',
          alt: 'Scatter plot mapping recency against purchase frequency colored by customer segment'
        },
        {
          src: 'assets/projects/rfm/05_rfm_profile.png',
          label: 'RFM Profile',
          caption: 'Chart 5 of 5 — Normalized RFM Segment Profile heatmap comparing Recency, Frequency, and Monetary levels across segments.',
          alt: 'Normalized heatmap showing Recency, Frequency, and Monetary profiles for VIP, Regular, Occasional, and At Risk segments'
        }
      ]
    },
    coffee: {
      projectTitle: 'Coffee Sales Analysis — Excel Dashboard',
      matte: true,
      slides: [
        {
          src: 'assets/projects/coffee/dashboard.png',
          label: 'Excel Dashboard',
          caption: 'Interactive Excel Dashboard (2024–2025): ~$122.3K revenue, 3,896 transactions, 95.78% card share, 74% weekday revenue, and +88% March 2025 YoY growth.',
          alt: 'Interactive Coffee Sales Performance Excel dashboard showing KPIs, slicers, payment method breakdown, weekday vs weekend split, time of day, YoY comparison, and top products'
        }
      ]
    }
  };

  /* Track current active slide index for each gallery */
  const galleryState = {
    manufacturing: 0,
    dataco: 0,
    rfm: 0,
    coffee: 0
  };

  /* ---------- Theme Toggle (Dark default) ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const THEME_KEY = 'kariman-portfolio-theme';

  const applyTheme = (theme) => {
    const safeTheme = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', safeTheme);
    if (themeToggle) {
      const next = safeTheme === 'dark' ? 'light' : 'dark';
      themeToggle.setAttribute('aria-label', `Switch to ${next} mode`);
      themeToggle.setAttribute('aria-pressed', String(safeTheme === 'light'));
      themeToggle.title = `Switch to ${next} mode`;
    }
  };

  const savedTheme = (() => {
    try { return localStorage.getItem(THEME_KEY); } catch { return null; }
  })();
  applyTheme(savedTheme || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try { localStorage.setItem(THEME_KEY, nextTheme); } catch { /* ignore */ }
    });
  }

  /* ---------- Header Scroll State & Progress Bar ---------- */
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle('scrolled', scrollY > 16);

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---------- Mobile Navigation Menu ---------- */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  const setMobileMenu = (open) => {
    if (!mobileMenuBtn || !mobileNav) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.classList.toggle('open', open);
    mobileNav.hidden = !open;
  };

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      setMobileMenu(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('click', (e) => {
      if (
        mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !mobileMenuBtn.contains(e.target)
      ) {
        setMobileMenu(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        setMobileMenu(false);
        mobileMenuBtn.focus();
      }
    });
  }

  /* ---------- Active Section Scroll Spy ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const sections = navLinks
    .map((l) => document.getElementById(l.dataset.section))
    .filter(Boolean);
  const uniqueSections = Array.from(new Set(sections));

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const active = link.dataset.section === id;
      link.classList.toggle('active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const updateScrollSpyFallback = () => {
    const scrollPos = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    if (scrollPos >= docHeight - 60) {
      setActiveNav('contact');
      return;
    }
    if (window.scrollY < 160) {
      setActiveNav('home');
    }
  };

  if ('IntersectionObserver' in window && uniqueSections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -58% 0px',
        threshold: [0.05, 0.25, 0.5]
      }
    );
    uniqueSections.forEach((sec) => spyObserver.observe(sec));
  }
  window.addEventListener('scroll', updateScrollSpyFallback, { passive: true });

  /* ---------- Subtle Reveal Animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Project Gallery Tab Switchers ---------- */
  const setGallerySlide = (galleryKey, index) => {
    const data = GALLERIES[galleryKey];
    if (!data || !data.slides[index]) return;

    galleryState[galleryKey] = index;
    const slide = data.slides[index];

    const img = document.querySelector(`[data-gallery-img="${galleryKey}"]`);
    const caption = document.querySelector(`[data-gallery-caption="${galleryKey}"]`);
    if (img) {
      img.src = slide.src;
      img.alt = slide.alt;
    }
    if (caption) {
      caption.textContent = slide.caption;
    }

    document
      .querySelectorAll(`.gallery-tab[data-gallery="${galleryKey}"]`)
      .forEach((tab) => {
        const isCurrent = Number(tab.dataset.index) === index;
        tab.classList.toggle('active', isCurrent);
        tab.setAttribute('aria-selected', String(isCurrent));
      });
  };

  document.querySelectorAll('.gallery-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      setGallerySlide(tab.dataset.gallery, Number(tab.dataset.index));
    });
  });

  /* ---------- Expandable Case-Study Details ---------- */
  document.querySelectorAll('.details-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(targetId);
      if (!panel) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
      const labelEl = btn.querySelector('.toggle-label');
      if (labelEl) {
        labelEl.textContent = expanded ? 'Read Case Study Details' : 'Hide Case Study Details';
      }
    });
  });

  /* ---------- Accessible Lightbox Modal ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxSub = document.getElementById('lightboxSub');
  const lightboxStage = document.getElementById('lightboxStage');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let activeLightbox = null;
  let lastFocusedEl = null;

  const renderLightbox = () => {
    if (!activeLightbox) return;
    const data = GALLERIES[activeLightbox.key];
    const slide = data.slides[activeLightbox.index];

    lightboxTitle.textContent = `${data.projectTitle} — ${slide.label}`;
    lightboxSub.textContent = slide.caption;
    lightboxImg.src = slide.src;
    lightboxImg.alt = slide.alt;
    lightboxStage.classList.toggle('matte', Boolean(data.matte));

    const multi = data.slides.length > 1;
    lightboxPrev.hidden = !multi;
    lightboxNext.hidden = !multi;
  };

  const openLightbox = (key, triggerEl) => {
    if (!GALLERIES[key] || !lightbox) return;
    lastFocusedEl = triggerEl || document.activeElement;
    activeLightbox = { key, index: galleryState[key] || 0 };
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    activeLightbox = null;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  const stepLightbox = (delta) => {
    if (!activeLightbox) return;
    const data = GALLERIES[activeLightbox.key];
    const total = data.slides.length;
    if (total <= 1) return;
    activeLightbox.index = (activeLightbox.index + delta + total) % total;
    setGallerySlide(activeLightbox.key, activeLightbox.index);
    renderLightbox();
  };

  document.querySelectorAll('.gallery-frame[data-lightbox]').forEach((frame) => {
    const key = frame.dataset.lightbox;
    frame.addEventListener('click', () => openLightbox(key, frame));
    frame.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(key, frame);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* ---------- Copy Email Helper ---------- */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const originalText = btn.textContent;
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
      } catch {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
      }
      setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove('copied');
      }, 2000);
    });
  });

  /* ---------- Dynamic Copyright Year ---------- */
  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Contact Form — Validation & EmailJS Integration ---------- */
  // Replace the three placeholder values below with your real EmailJS credentials.
  // Never commit private keys or secret SMTP passwords to frontend code.
  const EMAILJS_CONFIG = {
    publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
    serviceId: 'YOUR_EMAILJS_SERVICE_ID',
    templateId: 'YOUR_EMAILJS_TEMPLATE_ID',
    recipientEmail: 'karimanabdelmajed@gmail.com'
  };

  const isEmailJsConfigured = () => {
    const placeholders = [
      EMAILJS_CONFIG.publicKey,
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId
    ];
    return placeholders.every((v) => v && !v.startsWith('YOUR_EMAILJS_'));
  };

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const fields = {
      name: {
        input: document.getElementById('contactName'),
        error: document.getElementById('nameError'),
        label: 'full name'
      },
      email: {
        input: document.getElementById('contactEmail'),
        error: document.getElementById('emailError'),
        label: 'email address'
      },
      subject: {
        input: document.getElementById('contactSubject'),
        error: document.getElementById('subjectError'),
        label: 'subject'
      },
      message: {
        input: document.getElementById('contactMessage'),
        error: document.getElementById('messageError'),
        label: 'message'
      }
    };

    const submitBtn = document.getElementById('formSubmitBtn');
    const submitLabel = document.getElementById('formSubmitLabel');
    const spinner = document.getElementById('formSpinner');
    const sendIcon = document.getElementById('formSendIcon');
    const formStatus = document.getElementById('formStatus');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const setFieldError = (field, message) => {
      if (!field || !field.input || !field.error) return;
      if (message) {
        field.input.setAttribute('aria-invalid', 'true');
        field.error.textContent = message;
        field.error.hidden = false;
      } else {
        field.input.removeAttribute('aria-invalid');
        field.error.textContent = '';
        field.error.hidden = true;
      }
    };

    const setFormStatus = (type, message) => {
      if (!formStatus) return;
      if (!message) {
        formStatus.hidden = true;
        formStatus.textContent = '';
        formStatus.className = 'form-status';
        return;
      }
      formStatus.className = `form-status ${type}`;
      formStatus.textContent = message;
      formStatus.hidden = false;
    };

    const setSendingState = (sending) => {
      if (submitBtn) submitBtn.disabled = sending;
      if (submitLabel) submitLabel.textContent = sending ? 'Sending...' : 'Send Message';
      if (spinner) spinner.hidden = !sending;
      if (sendIcon) sendIcon.hidden = sending;
    };

    const validateField = (key) => {
      const field = fields[key];
      const val = (field.input.value || '').trim();
      if (!val) {
        setFieldError(field, `Please enter your ${field.label}.`);
        return false;
      }
      if (key === 'email' && !emailPattern.test(val)) {
        setFieldError(field, 'Please enter a valid email address.');
        return false;
      }
      setFieldError(field, '');
      return true;
    };

    Object.keys(fields).forEach((key) => {
      fields[key].input.addEventListener('input', () => {
        if (fields[key].input.getAttribute('aria-invalid') === 'true') {
          validateField(key);
        }
        if (!formStatus.hidden) setFormStatus('', '');
      });
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      setFormStatus('', '');

      const results = Object.keys(fields).map((key) => validateField(key));
      if (results.includes(false)) {
        const firstInvalid = Object.keys(fields).find(
          (key) => fields[key].input.getAttribute('aria-invalid') === 'true'
        );
        if (firstInvalid) fields[firstInvalid].input.focus();
        return;
      }

      if (!isEmailJsConfigured()) {
        setFormStatus(
          'error',
          'This contact form is not activated yet. Please add your EmailJS credentials or reach out directly via karimanabdelmajed@gmail.com.'
        );
        return;
      }

      if (typeof window.emailjs === 'undefined') {
        setFormStatus(
          'error',
          'The email service could not be loaded. Please check your connection and try again, or email karimanabdelmajed@gmail.com directly.'
        );
        return;
      }

      setSendingState(true);
      try {
        window.emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
        await window.emailjs.send(
          EMAILJS_CONFIG.serviceId,
          EMAILJS_CONFIG.templateId,
          {
            to_email: EMAILJS_CONFIG.recipientEmail,
            from_name: fields.name.input.value.trim(),
            from_email: fields.email.input.value.trim(),
            reply_to: fields.email.input.value.trim(),
            subject: fields.subject.input.value.trim(),
            message: fields.message.input.value.trim()
          }
        );
        contactForm.reset();
        Object.keys(fields).forEach((key) => setFieldError(fields[key], ''));
        setFormStatus(
          'success',
          'Your message has been sent successfully. Thank you for reaching out!'
        );
      } catch {
        setFormStatus(
          'error',
          'Your message could not be sent right now. Your details have been kept — please try again or email karimanabdelmajed@gmail.com directly.'
        );
      } finally {
        setSendingState(false);
      }
    });
  }
})();
