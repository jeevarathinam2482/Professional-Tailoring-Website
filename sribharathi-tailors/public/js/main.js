const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
btn.addEventListener('click', () => { const o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });

const form = document.getElementById('enquiry');
if (form) form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = document.getElementById('status'), data = Object.fromEntries(new FormData(form));
  if (!data.name.trim() || !/^[0-9+()\-\s]{7,20}$/.test(data.phone.trim())) {
    status.className = 'err'; status.textContent = 'Enter your name and a valid phone number.'; return;
  }
  status.className = ''; status.textContent = 'Sending...';
  try {
    const r = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!r.ok) throw new Error((await r.json()).error || 'Request failed');
    form.reset(); status.className = 'ok'; status.textContent = 'Thank you. We have your enquiry and will call you back soon.';
  } catch (err) {
    status.className = 'err'; status.textContent = 'Could not send. Please try again. (' + err.message + ')';
  }
});
