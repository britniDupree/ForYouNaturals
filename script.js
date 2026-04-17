function handleSignup(e) {
  e.preventDefault();
  const msg = document.getElementById('signup-msg');
  msg.classList.remove('hidden');
  e.target.reset();
}

function handleContact(e) {
  e.preventDefault();
  const msg = document.getElementById('contact-msg');
  msg.classList.remove('hidden');
  e.target.reset();
}
