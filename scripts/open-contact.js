const contactButton = document.getElementById("contact-button");
const contactForm = document.getElementById("contactModal");

contactButton.addEventListener('click', () => {
  contactForm.style.display = 'flex';
  contactForm.offsetHeight;
  contactForm.showModal();
  document.body.classList.add('stop-scroll');
})

contactForm.addEventListener('close', () => {  
  contactForm.style.display = 'none';
  document.body.classList.remove('stop-scroll');
})