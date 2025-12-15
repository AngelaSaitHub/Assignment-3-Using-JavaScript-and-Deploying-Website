// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.

const contactForm = document.getElementById('contact-form');
const confirmation = document.getElementById('confirmation');
const backBtn = document.getElementById('back-home');


contactForm.addEventListener('submit', function (e) {
  e.preventDefault();


  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }


  contactForm.style.display = 'none';
  confirmation.style.display = 'block';
});


backBtn.addEventListener('click', function () {
  window.location.href = '../index.html';
});
