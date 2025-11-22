// Responsive Navbar Toggle
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Hero CTA Button
document.getElementById('quoteBtn').addEventListener('click', () => {
  alert("Thank you for your interest! Our team will reach out with a free quote soon 🚗✨");
});

// Testimonial Auto-Slider
const testimonials = document.querySelectorAll('.testimonial');
let currentTestimonial = 0;

setInterval(() => {
  testimonials[currentTestimonial].classList.remove('active');
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  testimonials[currentTestimonial].classList.add('active');
}, 4000);

// Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields before submitting.");
    return;
  }

  alert("Thank you, " + name + "! We'll get back to you soon.");
  this.reset();
});
