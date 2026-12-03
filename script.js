(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const savedTheme = localStorage.getItem('af-theme');
  const initialTheme = savedTheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = initialTheme;
  const paintTheme = () => { themeIcon.textContent = root.dataset.theme === 'dark' ? '☀' : '☾'; themeButton.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); };
  paintTheme();
  themeButton.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('af-theme', root.dataset.theme); paintTheme(); });

  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuButton.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); }));

  const comparison = document.querySelector('.comparison');
  const range = comparison.querySelector('input[type="range"]');
  const before = comparison.querySelector('.comparison-before');
  const handle = comparison.querySelector('.compare-handle');
  const updateComparison = () => { before.style.width = `${range.value}%`; handle.style.left = `${range.value}%`; };
  range.addEventListener('input', updateComparison); updateComparison();
  const resizeBefore = () => { before.querySelector('img').style.width = `${comparison.clientWidth}px`; };
  resizeBefore(); window.addEventListener('resize', resizeBefore);

  document.querySelectorAll('[data-procedure]').forEach(link => link.addEventListener('click', () => {
    const wanted = link.dataset.procedure;
    document.querySelectorAll('input[name="procedures"]').forEach(box => { if (box.value === wanted) box.checked = true; });
  }));

  const form = document.getElementById('inquiryForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', event => {
    event.preventDefault();
    status.className = 'form-status';
    const data = new FormData(form);
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const required = ['firstName','lastName','email','phone'];
    const missing = required.some(key => !String(data.get(key) || '').trim());
    if (missing || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g,'').length < 7 || !data.get('consent')) {
      status.textContent = 'Please complete all required fields, enter a valid email and phone number, and confirm the contact consent.';
      status.classList.add('error');
      form.reportValidity();
      return;
    }
    status.textContent = 'Your form is validated, but this website is not connected to the clinic inbox yet. Please call +1 (310) 271-1133 or email Dermasurgeon@hotmail.com to send your inquiry.';
    status.classList.add('error');
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
