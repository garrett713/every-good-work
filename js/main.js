/* ============================================================
   Every Good Work Ministries — Main Application
   ============================================================
   Handles: Content rendering, GSAP scroll-driven animations,
   photo stream gallery with lightbox, Formspree forms,
   sticky nav, smooth scrolling, mobile menu.
   ============================================================ */

(function () {
  'use strict';

  // ─────────────────────────────────────────────────────────
  // UTILITY: Image with graceful fallback
  // ─────────────────────────────────────────────────────────
  function createImage(src, alt) {
    var img = document.createElement('img');
    img.src = src;
    img.alt = alt || '';
    img.loading = 'lazy';
    img.onerror = function () {
      var ph = document.createElement('div');
      ph.className = 'placeholder-img';
      ph.textContent = src.split('/').pop();
      ph.setAttribute('role', 'img');
      ph.setAttribute('aria-label', alt || 'Placeholder');
      if (this.parentNode) this.parentNode.replaceChild(ph, this);
    };
    return img;
  }

  // ─────────────────────────────────────────────────────────
  // UTILITY: Split text into paragraphs
  // ─────────────────────────────────────────────────────────
  function toParagraphs(text, count) {
    var sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
    var per = Math.ceil(sentences.length / count);
    var result = [];
    for (var i = 0; i < sentences.length; i += per) {
      result.push(sentences.slice(i, i + per).join('').trim());
    }
    return result;
  }

  // ─────────────────────────────────────────────────────────
  // RENDER: Populate page from SITE_CONTENT
  // ─────────────────────────────────────────────────────────
  function render() {
    var C = SITE_CONTENT;

    // Nav
    var navLinks = document.getElementById('nav-links');
    var wordmark = document.getElementById('nav-wordmark');
    if (wordmark) wordmark.textContent = C.nav.logoText;

    C.nav.links.forEach(function (link) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.label;
      li.appendChild(a);
      navLinks.appendChild(li);
    });

    // Hero
    document.getElementById('hero-title').textContent = C.hero.title;
    document.getElementById('hero-subtitle').textContent = C.hero.subtitle;
    document.getElementById('hero-body').textContent = C.hero.body;
    document.getElementById('hero-btn').textContent = C.hero.buttonText;
    document.getElementById('hero-btn').href = C.hero.buttonLink;

    var heroBg = document.getElementById('hero-bg');
    heroBg.appendChild(createImage(C.hero.image, 'Community in action'));

    // Mission
    document.getElementById('mission-heading').textContent = C.mission.heading;
    document.getElementById('mission-pullquote').textContent = C.mission.pullquote;

    var missionBody = document.getElementById('mission-body');
    toParagraphs(C.mission.body, 3).forEach(function (t) {
      var p = document.createElement('p');
      p.className = 'text-large';
      p.textContent = t;
      missionBody.appendChild(p);
    });

    var missionImg = document.getElementById('mission-image');
    missionImg.appendChild(createImage(C.mission.image, 'Our mission'));

    // Projects — Visual Photo Stream
    document.getElementById('projects-heading').textContent = C.projects.heading;

    var grid = document.getElementById('projects-grid');
    C.projects.groups.forEach(function (group, groupIdx) {
      group.photos.forEach(function (photo, photoIdx) {
        var item = document.createElement('div');
        item.className = 'gallery-item anim';
        item.setAttribute('data-group', groupIdx);
        item.setAttribute('data-photo', photoIdx);
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.setAttribute('aria-label', 'View photo from ' + group.label);

        var imgEl = createImage(photo, group.label);
        item.appendChild(imgEl);

        // Open lightbox on click
        item.addEventListener('click', function () {
          openLightbox(groupIdx, photoIdx);
        });
        item.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(groupIdx, photoIdx);
          }
        });

        grid.appendChild(item);
      });
    });

    // Closing note
    var noteEl = document.getElementById('projects-note');
    if (noteEl) noteEl.textContent = C.projects.closingNote;

    // Give
    document.getElementById('give-heading').textContent = C.give.heading;

    var giveBody = document.getElementById('give-body');
    toParagraphs(C.give.body, 3).forEach(function (t) {
      var p = document.createElement('p');
      p.textContent = t;
      giveBody.appendChild(p);
    });

    var impactGrid = document.getElementById('impact-grid');
    C.give.impactCards.forEach(function (card) {
      var div = document.createElement('div');
      div.className = 'impact-card anim';
      var amt = document.createElement('div');
      amt.className = 'amount';
      amt.textContent = card.amount;
      var desc = document.createElement('p');
      desc.textContent = card.description;
      div.appendChild(amt);
      div.appendChild(desc);
      impactGrid.appendChild(div);
    });

    // Give status
    var giveStatus = document.getElementById('give-status');
    if (C.give.givingLive) {
      var btn = document.createElement('a');
      btn.href = C.give.donateUrl;
      btn.className = 'btn btn-primary';
      btn.textContent = C.give.donateButtonText;
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
      giveStatus.appendChild(btn);
    } else {
      var badge = document.createElement('div');
      badge.className = 'coming-soon-badge';
      badge.innerHTML = '<span class="dot"></span> Online giving coming soon';
      giveStatus.appendChild(badge);

      var capture = document.createElement('div');
      capture.className = 'email-capture';
      var capText = document.createElement('p');
      capText.textContent = C.give.emailCaptureText;
      capture.appendChild(capText);

      var form = document.createElement('form');
      form.className = 'email-capture-form';
      form.id = 'email-capture-form';
      form.noValidate = true;

      var input = document.createElement('input');
      input.type = 'email';
      input.name = 'email';
      input.placeholder = 'Your email address';
      input.required = true;
      input.setAttribute('aria-label', 'Email address');
      input.autocomplete = 'email';

      var submitBtn = document.createElement('button');
      submitBtn.type = 'submit';
      submitBtn.className = 'btn btn-primary';
      submitBtn.textContent = 'Notify Me';

      form.appendChild(input);
      form.appendChild(submitBtn);
      capture.appendChild(form);

      var success = document.createElement('div');
      success.className = 'form-success';
      success.id = 'email-capture-success';
      success.textContent = "You\u2019re on the list! We\u2019ll let you know when giving opens.";
      capture.appendChild(success);

      var error = document.createElement('div');
      error.className = 'form-error';
      error.id = 'email-capture-error';
      error.textContent = 'Please enter a valid email address.';
      capture.appendChild(error);

      giveStatus.appendChild(capture);
    }

    // Partner
    document.getElementById('partner-heading').textContent = C.partner.heading;
    var partnerBody = document.getElementById('partner-body');
    toParagraphs(C.partner.body, 3).forEach(function (t) {
      var p = document.createElement('p');
      p.textContent = t;
      partnerBody.appendChild(p);
    });
    var partnerBtn = document.getElementById('partner-btn');
    partnerBtn.textContent = C.partner.buttonText;
    partnerBtn.href = C.partner.buttonLink;

    var partnerImg = document.getElementById('partner-image');
    partnerImg.appendChild(createImage(C.partner.image, 'Partner with us'));

    // Contact
    document.getElementById('contact-heading').textContent = C.contact.heading;
    document.getElementById('contact-subtext').textContent = C.contact.subtext;
    document.getElementById('contact-success').textContent = C.contact.successMessage;
    document.getElementById('contact-submit').textContent = C.contact.buttonText;

    // Footer
    document.getElementById('footer-brand').textContent = C.footer.brand;
    document.getElementById('footer-tagline').textContent = C.footer.tagline;

    var footerLinks = document.getElementById('footer-links');
    var emailLink = document.createElement('a');
    emailLink.href = 'mailto:' + C.footer.email;
    emailLink.textContent = C.footer.email;
    footerLinks.appendChild(emailLink);

    var pLink = document.createElement('a');
    pLink.href = C.footer.partnerLink;
    pLink.textContent = C.footer.partnerLinkText;
    pLink.target = '_blank';
    pLink.rel = 'noopener noreferrer';
    footerLinks.appendChild(pLink);

    document.getElementById('footer-copyright').textContent =
      '\u00A9 ' + new Date().getFullYear() + ' Every Good Work Ministries. All rights reserved.';
  }

  // ─────────────────────────────────────────────────────────
  // NAVIGATION
  // ─────────────────────────────────────────────────────────
  function initNav() {
    var nav = document.getElementById('nav');
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');

    // Sticky frosted-glass effect
    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // Mobile toggle
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.classList.toggle('active');
      toggle.setAttribute('aria-expanded', open);
    });

    // Close on link click
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Smooth scroll
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        var offset = nav.offsetHeight + 20;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });

    // Active link
    var sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', function () {
      var pos = window.scrollY + 200;
      sections.forEach(function (s) {
        var top = s.offsetTop - nav.offsetHeight - 60;
        var bot = top + s.offsetHeight;
        var link = links.querySelector('a[href="#' + s.id + '"]');
        if (link) link.classList.toggle('active', pos >= top && pos < bot);
      });
    }, { passive: true });
  }

  // ─────────────────────────────────────────────────────────
  // ANIMATIONS — GSAP + ScrollTrigger (Mercury/Apple grade)
  // ─────────────────────────────────────────────────────────
  function initAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.anim, .anim-left, .anim-right, .anim-scale').forEach(function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Hero — staggered entrance
    var heroTl = gsap.timeline({ delay: 0.4 });
    heroTl
      .to('#hero-title', { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' })
      .to('#hero-subtitle', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.8')
      .to('#hero-body', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6')
      .to('#hero-btn', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.5');

    // Hero parallax
    gsap.to('.hero-bg', {
      yPercent: 25,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.5 }
    });

    // Generic scroll reveals
    gsap.utils.toArray('.anim').forEach(function (el) {
      if (el.closest('.hero')) return;
      gsap.to(el, {
        opacity: 1, y: 0, duration: 1, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    gsap.utils.toArray('.anim-left').forEach(function (el) {
      gsap.to(el, {
        opacity: 1, x: 0, duration: 1.1, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      });
    });

    gsap.utils.toArray('.anim-right').forEach(function (el) {
      gsap.to(el, {
        opacity: 1, x: 0, duration: 1.1, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      });
    });

    // Staggered gallery items
    var items = gsap.utils.toArray('.gallery-item');
    if (items.length) {
      gsap.to(items, {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: '.projects-grid', start: 'top 82%', once: true }
      });
    }

    // Staggered impact cards
    var impacts = gsap.utils.toArray('.impact-card');
    if (impacts.length) {
      gsap.to(impacts, {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: '.impact-grid', start: 'top 82%', once: true }
      });
    }
  }

  // ─────────────────────────────────────────────────────────
  // LIGHTBOX — Photo gallery slideshow
  // ─────────────────────────────────────────────────────────
  var lightboxState = { groupIdx: 0, photoIndex: 0 };

  function openLightbox(groupIdx, photoIdx) {
    var group = SITE_CONTENT.projects.groups[groupIdx];
    if (!group) return;

    lightboxState.groupIdx = groupIdx;
    lightboxState.photoIndex = photoIdx;

    var overlay = document.getElementById('lightbox');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    updateLightboxImage();
    renderDots();

    // Animate in
    gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
    gsap.fromTo('.lightbox-content', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out', delay: 0.1 });
  }

  function closeLightbox() {
    var overlay = document.getElementById('lightbox');
    gsap.to(overlay, {
      opacity: 0, duration: 0.25, ease: 'power2.in',
      onComplete: function () {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  function updateLightboxImage() {
    var group = SITE_CONTENT.projects.groups[lightboxState.groupIdx];
    var wrap = document.getElementById('lightbox-image');
    wrap.innerHTML = '';

    var img = createImage(group.photos[lightboxState.photoIndex], group.label);
    wrap.appendChild(img);

    // Show group label and photo count
    document.getElementById('lightbox-title').textContent = group.label;
    document.getElementById('lightbox-story').textContent =
      'Photo ' + (lightboxState.photoIndex + 1) + ' of ' + group.photos.length;

    // Update dots
    document.querySelectorAll('.lightbox-dot').forEach(function (dot, i) {
      dot.classList.toggle('active', i === lightboxState.photoIndex);
    });
  }

  function renderDots() {
    var container = document.getElementById('lightbox-dots');
    container.innerHTML = '';
    var group = SITE_CONTENT.projects.groups[lightboxState.groupIdx];
    if (group.photos.length <= 1) return;

    group.photos.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.className = 'lightbox-dot' + (i === lightboxState.photoIndex ? ' active' : '');
      dot.setAttribute('aria-label', 'Photo ' + (i + 1));
      dot.addEventListener('click', function () {
        lightboxState.photoIndex = i;
        updateLightboxImage();
      });
      container.appendChild(dot);
    });
  }

  function lightboxNav(dir) {
    var group = SITE_CONTENT.projects.groups[lightboxState.groupIdx];
    lightboxState.photoIndex = (lightboxState.photoIndex + dir + group.photos.length) % group.photos.length;
    updateLightboxImage();
  }

  function initLightbox() {
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev').addEventListener('click', function () { lightboxNav(-1); });
    document.getElementById('lightbox-next').addEventListener('click', function () { lightboxNav(1); });

    // Close on overlay click
    document.getElementById('lightbox').addEventListener('click', function (e) {
      if (e.target === this) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
      var overlay = document.getElementById('lightbox');
      if (!overlay.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxNav(-1);
      if (e.key === 'ArrowRight') lightboxNav(1);
    });

    // Touch/swipe support
    var startX = 0;
    var lightboxEl = document.getElementById('lightbox');
    lightboxEl.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
    }, { passive: true });
    lightboxEl.addEventListener('touchend', function (e) {
      var diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        lightboxNav(diff > 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  // ─────────────────────────────────────────────────────────
  // FORMS — Formspree
  // ─────────────────────────────────────────────────────────
  function initForms() {
    var C = SITE_CONTENT;
    var url = 'https://formspree.io/f/' + C.formspreeId;

    // Contact form
    var contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      var name = document.getElementById('contact-name');
      var email = document.getElementById('contact-email');
      var msg = document.getElementById('contact-message');

      [name, email, msg].forEach(function (f) { f.classList.remove('error'); });
      document.querySelectorAll('#contact-form .form-error').forEach(function (el) { el.classList.remove('visible'); });

      if (!name.value.trim()) { name.classList.add('error'); document.getElementById('error-name').classList.add('visible'); valid = false; }
      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { email.classList.add('error'); document.getElementById('error-email').classList.add('visible'); valid = false; }
      if (!msg.value.trim()) { msg.classList.add('error'); document.getElementById('error-message').classList.add('visible'); valid = false; }

      if (!valid) return;

      var btn = document.getElementById('contact-submit');
      btn.textContent = 'Sending\u2026';
      btn.disabled = true;

      fetch(url, { method: 'POST', body: new FormData(contactForm), headers: { 'Accept': 'application/json' } })
        .then(function (r) {
          if (r.ok) {
            contactForm.style.display = 'none';
            document.getElementById('contact-success').classList.add('visible');
          } else { throw new Error(); }
        })
        .catch(function () {
          btn.textContent = C.contact.buttonText;
          btn.disabled = false;
          alert('Something went wrong. Please email us at ' + C.footer.email);
        });
    });

    // Email capture (if giving not live)
    if (!C.give.givingLive) {
      setTimeout(function () {
        var emailForm = document.getElementById('email-capture-form');
        if (!emailForm) return;
        emailForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var input = emailForm.querySelector('input[type="email"]');
          var errEl = document.getElementById('email-capture-error');
          var succEl = document.getElementById('email-capture-success');

          input.classList.remove('error');
          if (errEl) errEl.classList.remove('visible');

          if (!input.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
            input.classList.add('error');
            if (errEl) errEl.classList.add('visible');
            return;
          }

          var btn = emailForm.querySelector('button');
          btn.textContent = 'Sending\u2026';
          btn.disabled = true;

          var fd = new FormData();
          fd.append('email', input.value);
          fd.append('_subject', 'Giving notification signup');

          fetch(url, { method: 'POST', body: fd, headers: { 'Accept': 'application/json' } })
            .then(function (r) {
              if (r.ok) {
                emailForm.style.display = 'none';
                if (succEl) succEl.classList.add('visible');
              } else { throw new Error(); }
            })
            .catch(function () {
              btn.textContent = 'Notify Me';
              btn.disabled = false;
              alert('Something went wrong. Please try again.');
            });
        });
      }, 100);
    }
  }

  // ─────────────────────────────────────────────────────────
  // INIT
  // ─────────────────────────────────────────────────────────
  function init() {
    render();
    initNav();
    initAnimations();
    initLightbox();
    initForms();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
