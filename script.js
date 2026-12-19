const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Before publishing, replace the contact details in this file with your real details.
const BUSINESS_EMAIL = 'monasdocumentationhub.com';
const BUSINESS_PHONE = '918951548481'; // International format, digits only
const emailLink = document.getElementById('email-link');
emailLink.textContent = BUSINESS_EMAIL;
emailLink.href = `mailto:${BUSINESS_EMAIL}`;
if (BUSINESS_PHONE) {
  const phoneLink = document.getElementById('phone-link');
  phoneLink.textContent = `+${BUSINESS_PHONE}`;
  phoneLink.href = `https://wa.me/${BUSINESS_PHONE}`;
}
document.getElementById('enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Website enquiry — ${data.get('service')}`);
  const body = encodeURIComponent(
`Name: ${data.get('name')}
Business: ${data.get('business') || 'Not provided'}
Contact: ${data.get('reply')}
Service: ${data.get('service')}

Requirement:
${data.get('message') || 'Not provided'}`
  );
  if (!BUSINESS_EMAIL || BUSINESS_EMAIL === 'YOUR_EMAIL@example.com') {
    alert('Please add your business email in script.js before using the enquiry form.');
    return;
  }
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
});