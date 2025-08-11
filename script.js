// Navigation button logic to switch sections
  const sections = {
    home: document.getElementById('home-section'),
    plans: document.getElementById('plans-section'),
    gic: document.getElementById('gic-section'),
    contact: document.getElementById('contact-section'),
    other: document.getElementById('other-section'),
  };
  const navButtons = {
    home: document.getElementById('btn-home'),
    plans: document.getElementById('btn-plans'),
    gic: document.getElementById('btn-gic'),
    contact: document.getElementById('btn-contact'),
    other: document.getElementById('btn-other'),
  };

  function setActiveSection(sectionKey) {
    Object.entries(sections).forEach(([key, section]) => {
      if (key === sectionKey) {
        section.classList.add('active');
        section.setAttribute('tabindex', '0');
        section.focus();
      } else {
        section.classList.remove('active');
        section.setAttribute('tabindex', '-1');
      }
    });
    Object.entries(navButtons).forEach(([key, btn]) => {
      if (key === sectionKey) {
        btn.setAttribute('aria-selected', 'true');
        btn.classList.add('active');
        btn.focus();
      } else {
        btn.setAttribute('aria-selected', 'false');
        btn.classList.remove('active');
      }
    });
    window.scrollTo({ top: 0, behavior: 'instant' }); // Scroll to top instantly on section change
  }

  Object.entries(navButtons).forEach(([key, btn]) => {
    btn.addEventListener('click', () => setActiveSection(key));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setActiveSection(key);
      }
    });
  });

  window.addEventListener('DOMContentLoaded', () => {
    setActiveSection('home');
  });

  // Contact form mailto logic
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e) => {
    if (!contactForm.checkValidity()) {
      return;
    }l̥
    e.preventDefault();
    const name = encodeURIComponent(contactForm['Name'].value.trim());
    const email = encodeURIComponent(contactForm['Email'].value.trim());
    const message = encodeURIComponent(contactForm['Message'].value.trim());
    const mailtoLink = `mailto:shreypatel00557@gmail.com?subject=${encodeURIComponent('Website Contact Form Message from ' + name)}&body=${encodeURIComponent('Name: ')+name+'%0A'+encodeURIComponent('Email: ')+email+'%0A%0A'+message}`;
    window.location.href = mailtoLink;
  });