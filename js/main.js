
const photos = document.querySelectorAll('.photo');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

photos.forEach((photo) => {
  const img = photo.querySelector('img');

  photo.addEventListener('mousemove', (event) => {
    if (reduceMotion.matches) return;
    const box = photo.getBoundingClientRect();
    // -0.5 to 0.5 from the centre of the photo
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    // move the image a little the opposite way to the mouse
    img.style.setProperty('--move-x', `${x * -4}%`);
    img.style.setProperty('--move-y', `${y * -4}%`);
  });

  photo.addEventListener('mouseleave', () => {
    img.style.setProperty('--move-x', '0');
    img.style.setProperty('--move-y', '0');
  });

  photo.addEventListener('touchstart', () => {
    photos.forEach((other) => {
      if (other !== photo) other.classList.remove('is-active');
    });
    photo.classList.toggle('is-active');
  }, { passive: true });
});

// Demo form: Bootstrap validation styles, nothing is sent anywhere.
const form = document.querySelector('#contact form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  form.classList.add('was-validated');
  if (form.checkValidity()) {
    form.reset();
    form.classList.remove('was-validated');
    alert('Thanks! This is a demo form, so your message was not sent.');
  }
});
