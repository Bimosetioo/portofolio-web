/* ============================================
   BIMO SETIO MUKTI - PORTFOLIO JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // 1. NAVBAR - SCROLL & MOBILE TOGGLE
  // ============================================
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNav();
    toggleBackToTop();
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // Active nav based on scroll position
  function updateActiveNav() {
    const sections = ['home', 'about', 'skills', 'projects', 'education', 'contact'];
    const scrollY = window.scrollY + 120;

    sections.forEach(id => {
      const section = document.getElementById(id);
      if (!section) return;
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (scrollY >= top && scrollY < bottom) {
        allNavLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.getElementById(`nav-${id}`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }

  // ============================================
  // 2. TYPEWRITER EFFECT
  // ============================================
  const typewriterEl = document.getElementById('typewriter');
  const phrases = [
    'Mahasiswa Sistem Informasi',
    'PHP Developer',
    'Python Enthusiast',
    'MySQL Database User',
    'Web Developer',
    'Problem Solver'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function typeWriter() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
      typewriterEl.textContent = currentPhrase.slice(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      typewriterEl.textContent = currentPhrase.slice(0, charIndex + 1);
      charIndex++;
      typingSpeed = 85;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400;
    }

    setTimeout(typeWriter, typingSpeed);
  }

  if (typewriterEl) typeWriter();

  // ============================================
  // 3. PARTICLE SYSTEM
  // ============================================
  const particlesContainer = document.getElementById('particles');

  function createParticles() {
    const colors = [
      'rgba(139,92,246,0.6)',
      'rgba(59,130,246,0.6)',
      'rgba(6,182,212,0.5)',
      'rgba(167,139,250,0.5)',
      'rgba(96,165,250,0.5)',
    ];

    for (let i = 0; i < 25; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      const size = Math.random() * 4 + 1.5;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const left = Math.random() * 100;
      const duration = Math.random() * 20 + 15;
      const delay = Math.random() * 20;

      Object.assign(particle.style, {
        width: `${size}px`,
        height: `${size}px`,
        background: color,
        left: `${left}%`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        boxShadow: `0 0 ${size * 2}px ${color}`,
      });

      particlesContainer.appendChild(particle);
    }
  }

  if (particlesContainer) createParticles();

  // ============================================
  // 4. REVEAL ON SCROLL (INTERSECTION OBSERVER)
  // ============================================
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');

        // Trigger skill bars when skills section is revealed
        if (entry.target.closest('#skills') || entry.target.classList.contains('skills-categories')) {
          animateSkillBars();
        }
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));

  // Stagger reveal for grid items
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
  });

  // ============================================
  // 5. SKILL BARS ANIMATION
  // ============================================
  let barsAnimated = false;

  function animateSkillBars() {
    if (barsAnimated) return;
    barsAnimated = true;

    const skillBars = document.querySelectorAll('.skill-bar');
    setTimeout(() => {
      skillBars.forEach(bar => {
        const targetWidth = bar.getAttribute('data-width');
        bar.style.width = `${targetWidth}%`;
      });
    }, 200);
  }

  // Also observe the skills section directly
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) animateSkillBars();
    }, { threshold: 0.2 });
    skillsObserver.observe(skillsSection);
  }

  // ============================================
  // 6. CONTACT FORM - FORMSPREE INTEGRATION
  // ============================================
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn = document.getElementById('send-message-btn');
      const originalBtnText = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12a9 9 0 11-6.219-8.56"/>
        </svg>
        <span>Mengirim...</span>
      `;
      btn.style.opacity = '0.7';

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          form.style.display = 'none';
          formSuccess.style.display = 'flex';
          formSuccess.style.flexDirection = 'column';
          formSuccess.style.alignItems = 'center';
          form.reset();
        } else {
          alert('Oops! Terdapat masalah. Pastikan Action URL Formspree sudah diset.');
        }
      } catch (error) {
        alert('Oops! Terjadi masalah jaringan saat terhubung dengan Formspree.');
      } finally {
        btn.disabled = false;
        btn.innerHTML = originalBtnText;
        btn.style.opacity = '1';

        if (formSuccess.style.display === 'flex') {
          setTimeout(() => {
            form.style.display = 'flex';
            formSuccess.style.display = 'none';
          }, 6000);
        }
      }
    });
  }

  // ============================================
  // 7. BACK TO TOP BUTTON
  // ============================================
  const backToTop = document.getElementById('backToTop');

  function toggleBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // 8. SMOOTH ANCHOR LINKS
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const targetId = a.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'));
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============================================
  // 9. HERO IMAGE PARALLAX
  // ============================================
  const heroWrapper = document.querySelector('.hero-image-wrapper');

  document.addEventListener('mousemove', (e) => {
    if (!heroWrapper) return;
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 12;
    const y = (e.clientY / innerHeight - 0.5) * 12;

    heroWrapper.style.transform = `translate(${x}px, ${y}px)`;
  });

  // ============================================
  // 10. SKILL CARD HOVER GLOW
  // ============================================
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 0 24px rgba(139,92,246,0.2)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
    });
  });

  // ============================================
  // 11. TECH TAGS ANIMATION ON HOVER
  // ============================================
  document.querySelectorAll('.tech-tag').forEach((tag, i) => {
    tag.style.animationDelay = `${i * 0.05}s`;

    tag.addEventListener('click', (e) => {
      // Create ripple
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(139,92,246,0.3);
        transform: scale(0);
        animation: ripple-expand 0.5s linear;
        pointer-events: none;
        width: 100%;
        height: 100%;
        left: 0; top: 0;
      `;
      tag.style.position = 'relative';
      tag.style.overflow = 'hidden';
      tag.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

  // Add ripple keyframes dynamically
  const style = document.createElement('style');
  style.textContent = `@keyframes ripple-expand { to { transform: scale(2); opacity: 0; } }`;
  document.head.appendChild(style);

  // ============================================
  // 12. CURSOR GLOW EFFECT
  // ============================================
  const cursorGlow = document.createElement('div');
  cursorGlow.style.cssText = `
    width: 300px;
    height: 300px;
    position: fixed;
    pointer-events: none;
    background: radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    z-index: 0;
    border-radius: 50%;
    transition: opacity 0.3s;
  `;
  document.body.appendChild(cursorGlow);

  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });

  // ============================================
  // 13. MULTILANGUAGE SWITCHER (LENGKAP)
  // ============================================
  const dict = {
    id: {
      tags: ["tentang", "keahlian", "portofolio", "pendidikan", "kontak"],
      nav: ["Beranda", "Tentang Saya", "Keahlian", "Proyek", "Pendidikan", "Kontak"],
      heroBadge: "Tersedia untuk Peluang",
      heroDesc: "Mahasiswa <strong>Sistem Informasi</strong> di Universitas Gunadarma yang passionate dalam pengembangan web dan database. Siap membangun solusi digital yang inovatif.",
      btnProj: "Lihat Projects", btnCont: "Hubungi Saya", scrollDown: "Scroll ke Bawah",
      stats: ["Bahasa Pemrograman", "Proyek Dibuat", "Sistem Informasi"],
      aboutTitle: "Siapa Saya?", aboutP1: "Saya adalah <strong>Bimo Setio Mukti</strong>, mahasiswa aktif jurusan <strong>Sistem Informasi</strong> di <strong>Universitas Gunadarma</strong>. Saya memiliki minat yang besar dalam dunia pengembangan perangkat lunak dan teknologi informasi.",
      aboutP2: "Fokus utama saya adalah pengembangan web menggunakan <strong>PHP</strong> dan <strong>Python</strong>, serta pengelolaan database dengan <strong>MySQL</strong>. Saya senang memecahkan masalah kompleks dan membangun solusi yang efisien dan elegant.",
      aboutP3: "Saya mengincar peluang baru serta berkolaborasi dalam proyek yang nyata.",
      aboutLoc: "Depok, Jawa Barat", aboutDeg: "Sistem Informasi (S1)",
      aboutHigh1Sub: "Pendidikan Aktif", aboutHigh1: "S1 Sistem Informasi", aboutHigh2Sub: "Pemecah Masalah", aboutHigh2: "Analitis & Kreatif", aboutHigh3Sub: "Pembelajar Cepat", aboutHigh3: "Adaptif & Inovatif",
      skillsTitle: "Teknologi Saya", skillCats: ["Bahasa Pemrograman", "Basis Data", "Web & Alat"], skillSub: "Teknologi & Konsep",
      projTitle: "Proyek Pribadi", projDescs: [
        "Aplikasi e-commerce sederhana berbasis PHP dengan fitur manajemen produk, keranjang belanja, dan sistem order menggunakan database MySQL.",
        "Analisis dan visualisasi data menggunakan Python dengan library Pandas dan Matplotlib untuk mengolah dataset akademik Universitas Gunadarma.",
        "Chatbot berbasis Python menggunakan teknik NLP dasar untuk menjawab pertanyaan seputar jurusan Sistem Informasi dan informasi kampus.",
        "Sistem tiket digital event <strong>Gamagudabo Championship</strong>. Dibangun dengan <strong>Laravel (MVC)</strong> menampilkan web validasi QR-code, manajemen kuota dashboard realtime.",
        "Website profil perusahaan <strong>Minyak</strong>. Profil operasional dikelola via <strong>JSON</strong> dirender dengan <strong>HTML &amp; CSS</strong> murni, untuk kustomisasi performa energi."
      ], projDone: "✓ Selesai",
      ctaTitle: "Ada Proyek Menarik?", ctaSub: "Saya terbuka untuk kolaborasi dan peluang baru.", ctaBtn: "Ayo Diskusi",
      eduTitle: "Pengalaman & Pendidikan", eduBadge: ["Selesai Masa Jabatan", "Sedang Ditempuh"], eduDesc: ["Menjabat sebagai kepala departemen Hubungan Masyarakat dan Bisnis. Mengelola strategi komunikasi eksternal dan negosiasi sponsorship.", "Mempelajari pengembangan PL, manajemen basis data, jaringan komputer, praktikum. Aktif dalam pemrograman akademik."],
      contactTitle: "Hubungi Saya", contactSub: "Punya pertanyaan atau ingin berkolaborasi? Jangan ragu!", contactLabels: ["Email", "Lokasi", "Kampus"], labelForm: ["Nama Lengkap", "Email", "Subjek", "Pesan"], formPlace: ["Masukkan nama Anda", "email@contoh.com", "Topik diskusi", "Tuliskan pesan Anda di sini..."],
      formSend: " Kirim Pesan", formSuccObj: "Pesan Terkirim!", formSuccDesc: "Terima kasih, Saya akan membalas segera."
    },
    en: {
      tags: ["about", "skills", "portfolio", "education", "contact"],
      nav: ["Home", "About Me", "Skills", "Projects", "Education", "Contact"],
      heroBadge: "Available for Hire",
      heroDesc: "<strong>Information Systems</strong> student at Gunadarma University, passionate about web and database development. Ready to build up digital solutions.",
      btnProj: "View Projects", btnCont: "Contact Me", scrollDown: "Scroll Down",
      stats: ["Programming Langs", "Projects Done", "Information Systems"],
      aboutTitle: "Who Am I?", aboutP1: "I am <strong>Bimo Setio Mukti</strong>, an active <strong>Information Systems</strong> student at <strong>Gunadarma University</strong>. Having huge interests in software development & IT.",
      aboutP2: "My main focuses are full-stack development with <strong>PHP</strong> and <strong>Python</strong>, accompanied by <strong>MySQL</strong>. I enjoy resolving bugs & engineering scalable systems.",
      aboutP3: "Enthused to catch up with trends and collaborate on impactful real-world scopes.",
      aboutLoc: "Depok, West Java", aboutDeg: "Undergraduate (BSc)",
      aboutHigh1Sub: "Active Education", aboutHigh1: "BSc Information Systems", aboutHigh2Sub: "Problem Solver", aboutHigh2: "Analytical & Creative", aboutHigh3Sub: "Fast Learner", aboutHigh3: "Adaptive & Innovative",
      skillsTitle: "Tech Stack", skillCats: ["Programming Languages", "Databases", "Web & Tools"], skillSub: "Stack & Concepts",
      projTitle: "My Projects", projDescs: [
        "Simple PHP-based e-commerce application including product management, cart systems, and ordering flows utilizing MySQL.",
        "Data visualization employing Python, Pandas, and Matplotlib to analyze datasets at Gunadarma University domains.",
        "Python NLP Chatbot answering frequently sought QnAs regarding Information Systems major operations.",
        "Digital ticketing system for <strong>Gamagudabo Championship</strong>. Built utilizing <strong>Laravel (MVC)</strong> with QR Code validation, tickets quota metrics, and a full admin dashboard.",
        "Modern corporate profile for the <strong>Oil</strong> industry. Asset data dynamically retrieved via <strong>JSON</strong> rendered by pure <strong>HTML &amp; CSS</strong> to drive optimum agility."
      ], projDone: "✓ Completed",
      ctaTitle: "Have a New Project?", ctaSub: "Always looking onward for collaborative new opportunities.", ctaBtn: "Let's Talk",
      eduTitle: "Experience & Education", eduBadge: ["End of Tenure", "Currently Enrolled"], eduDesc: ["Serving as Head of Public & Business relations. Guiding external communication strategies and negotiating organizational sponsorships.", "Studying systems analysis, databases, logical algorithms. Inclusively active in programming practices."],
      contactTitle: "Get In Touch", contactSub: "Got inquiries or willing to work along? Mail away!", contactLabels: ["Email", "Location", "University"], labelForm: ["Full Name", "Email", "Subject", "Message body"], formPlace: ["Enter name", "mail@domain.com", "Chat topic", "State your thoughts here..."],
      formSend: " Send Message", formSuccObj: "Message Submitted!", formSuccDesc: "Thank you for reaching out, wait for my response!"
    }
  };

  let currentLang = localStorage.getItem('portfolio_lang') || 'id';
  const langToggleBtn = document.getElementById('langToggle');

  function applyLanguage(l) {
    const t = dict[l];

    const navigations = document.querySelectorAll('.nav-link');
    if (navigations.length >= 6) {
      for (let k = 0; k < 6; k++) navigations[k].innerText = t.nav[k];
    }
    const tags = document.querySelectorAll('.section-tag');
    tags.forEach((el, i) => { if (t.tags[i]) el.innerText = t.tags[i]; });

    document.querySelector('.hero-badge').innerHTML = `<span class="badge-dot"></span> ${t.heroBadge}`;
    document.querySelector('.hero-desc').innerHTML = t.heroDesc;
    const sd = document.querySelector('.scroll-indicator span');
    if (sd) sd.innerText = t.scrollDown;

    const hStats = document.querySelectorAll('.stat-label');
    hStats.forEach((el, i) => { if (t.stats[i]) el.innerText = t.stats[i]; });

    const hbp = document.getElementById('hero-btn-projects');
    if (hbp) hbp.childNodes[hbp.childNodes.length - 1].textContent = " " + t.btnProj;
    const hbc = document.getElementById('hero-btn-contact');
    if (hbc) hbc.childNodes[hbc.childNodes.length - 1].textContent = " " + t.btnCont;

    const abTitle = document.querySelector('#about .section-title');
    if (abTitle) abTitle.innerText = t.aboutTitle;
    const abPara = document.querySelectorAll('.about-paragraph');
    if (abPara.length >= 3) {
      abPara[0].innerHTML = t.aboutP1; abPara[1].innerHTML = t.aboutP2; abPara[2].innerHTML = t.aboutP3;
    }
    const iRows = document.querySelectorAll('.info-row span');
    if (iRows.length >= 3) { iRows[0].innerText = t.aboutLoc; iRows[2].innerText = t.aboutDeg; }

    const hlItem = document.querySelectorAll('.highlight-item');
    if (hlItem.length >= 3) {
      let s0 = hlItem[0].querySelector('strong'), sp0 = hlItem[0].querySelector('span');
      if (s0 && sp0) { s0.innerText = t.aboutHigh1Sub; sp0.innerText = t.aboutHigh1; }
      let s1 = hlItem[1].querySelector('strong'), sp1 = hlItem[1].querySelector('span');
      if (s1 && sp1) { s1.innerText = t.aboutHigh2Sub; sp1.innerText = t.aboutHigh2; }
      let s2 = hlItem[2].querySelector('strong'), sp2 = hlItem[2].querySelector('span');
      if (s2 && sp2) { s2.innerText = t.aboutHigh3Sub; sp2.innerText = t.aboutHigh3; }
    }

    const skTitle = document.querySelector('#skills .section-title');
    if (skTitle) skTitle.innerText = t.skillsTitle;
    const skCats = document.querySelectorAll('.skill-cat-header h3');
    for (let i = 0; i < 3; i++) { if (skCats[i]) skCats[i].innerText = t.skillCats[i]; }
    const skSub = document.querySelector('.tech-tags-title');
    if (skSub) skSub.innerText = t.skillSub;

    const prTitle = document.querySelector('#projects .section-title');
    if (prTitle) prTitle.innerText = t.projTitle;
    const prD = document.querySelectorAll('.project-desc');
    for (let i = 0; i < 5; i++) { if (prD[i]) prD[i].innerHTML = t.projDescs[i]; }
    const statDones = document.querySelectorAll('.project-status');
    statDones.forEach(s => s.innerText = t.projDone);

    const cta = document.querySelector('.cta-inner');
    if (cta) {
      cta.querySelector('h3').innerText = t.ctaTitle;
      cta.querySelector('p').innerText = t.ctaSub;
      cta.querySelector('.btn').innerText = t.ctaBtn;
    }

    const edTitle = document.querySelector('#education .section-title');
    if (edTitle) edTitle.innerText = t.eduTitle;
    const bge = document.querySelectorAll('.timeline-badge');
    if (bge.length >= 2) { bge[0].innerText = t.eduBadge[0]; bge[1].innerText = t.eduBadge[1]; }
    else if (bge.length === 1) { bge[0].innerText = t.eduBadge; }
    const edsc = document.querySelectorAll('.timeline-desc');
    if (edsc.length >= 2) { edsc[0].innerText = t.eduDesc[0]; edsc[1].innerText = t.eduDesc[1]; }
    else if (edsc.length === 1) { edsc[0].innerText = t.eduDesc; }

    const ctTitle = document.querySelector('#contact .section-title');
    if (ctTitle) ctTitle.innerText = t.contactTitle;
    const ctSub = document.querySelector('.section-subtitle');
    if (ctSub) ctSub.innerText = t.contactSub;
    const ctLbls = document.querySelectorAll('.contact-label');
    for (let i = 0; i < 3; i++) { if (ctLbls[i]) ctLbls[i].innerText = t.contactLabels[i]; }

    const fmN = document.querySelector('label[for="name"]'); if (fmN) fmN.innerText = t.labelForm[0];
    const fmE = document.querySelector('label[for="email"]'); if (fmE) fmE.innerText = t.labelForm[1];
    const fmS = document.querySelector('label[for="subject"]'); if (fmS) fmS.innerText = t.labelForm[2];
    const fmM = document.querySelector('label[for="message"]'); if (fmM) fmM.innerText = t.labelForm[3];

    const inN = document.getElementById('name'); if (inN) inN.placeholder = t.formPlace[0];
    const inE = document.getElementById('email'); if (inE) inE.placeholder = t.formPlace[1];
    const inS = document.getElementById('subject'); if (inS) inS.placeholder = t.formPlace[2];
    const inM = document.getElementById('message'); if (inM) inM.placeholder = t.formPlace[3];

    const btnSendSp = document.querySelector('#send-message-btn span');
    if (btnSendSp) btnSendSp.innerText = t.formSend;
    const succH3 = document.querySelector('.form-success h3');
    if (succH3) succH3.innerText = t.formSuccObj;
    const succP = document.querySelector('.form-success p');
    if (succP) succP.innerText = t.formSuccDesc;
  }

  if (langToggleBtn) {
    if (currentLang === 'en') {
      langToggleBtn.innerText = 'ID'; applyLanguage('en');
    }
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'id' ? 'en' : 'id';
      localStorage.setItem('portfolio_lang', currentLang);
      langToggleBtn.innerText = currentLang === 'id' ? 'EN' : 'ID';
      applyLanguage(currentLang);
    });
  }

  console.log('%c👋 Hi there! Portfolio of Bimo Setio Mukti', 'color: #8b5cf6; font-size: 14px; font-weight: bold;');
  console.log('%cBuilt with ❤️ using pure HTML, CSS & JavaScript', 'color: #a78bfa; font-size: 12px;');
});
