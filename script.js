document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');
  if(menuToggle){
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('show');
    });
  }

  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;
      window.location.href = `mailto:sejal@example.com?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\nEmail: ' + email)}`;
    });
  }
});
