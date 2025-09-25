// Smooth scroll and active nav highlighting
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', function (e) {
    const section = document.querySelector(this.getAttribute('href'));
    if(section){
      e.preventDefault();
      section.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
      }, 400)
    }
  });
});
window.addEventListener('scroll', () => {
  let navLinks = document.querySelectorAll('.nav-link');
  let offset = 100;
  let fromTop = window.scrollY + offset;
  navLinks.forEach(link => {
    let section = document.querySelector(link.getAttribute('href'));
    if(section){
      let top = section.offsetTop;
      let bottom = top + section.offsetHeight;
      if(fromTop >= top && fromTop < bottom){
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
});

// Form validation logic
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', function(e){
    let valid = true;
    form.querySelectorAll('input[required], textarea[required]').forEach(field => {
      if(!field.value.trim() ||
        (field.minLength && field.value.length < field.minLength) ||
        (field.maxLength && field.value.length > field.maxLength)){
        valid = false;
        field.classList.add('is-invalid');
      } else if(field.type === "email" && !/^[^@]+@[^@]+\.[^@]+$/.test(field.value)){
        valid = false;
        field.classList.add('is-invalid');
      } else {
        field.classList.remove('is-invalid');
      }
    });
    if(!valid){
      e.preventDefault();
      e.stopPropagation();
    }
  });
  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('input', function() {
      this.classList.remove('is-invalid');
    });
  });
}

// Gallery modal logic
document.querySelectorAll('.gallery-img').forEach(img => {
  img.addEventListener('click', function() {
    let modalImg = document.getElementById('lightboxImg');
    modalImg.src = this.dataset.img;
    modalImg.alt = this.alt;
  });
});

// “Today’s Special” logic
let today = new Date().getDay();
const specialBadge = document.getElementById('todaysSpecial');
if(specialBadge && (today === 2 || today === 5)){ // Tu/Fri
  specialBadge.classList.remove('d-none');
}

// Dark mode logic
const toggleDarkModeBtn = document.getElementById('toggleDarkMode');
const setDarkMode = mode => {
  if(mode){
    document.documentElement.classList.add('dark-mode');
    localStorage.setItem('dark', '1');
    document.getElementById('darkIcon').textContent = "☀️";
  } else {
    document.documentElement.classList.remove('dark-mode');
    localStorage.setItem('dark', '0');
    document.getElementById('darkIcon').textContent = "🌙";
  }
};
toggleDarkModeBtn &&
  toggleDarkModeBtn.addEventListener('click', () => {
    let on = !document.documentElement.classList.contains('dark-mode');
    setDarkMode(on);
  });
window.addEventListener('DOMContentLoaded', () => {
  if(localStorage.getItem('dark') === '1'){
    setDarkMode(true);
  }
});
