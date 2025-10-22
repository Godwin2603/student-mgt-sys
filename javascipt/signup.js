const form = document.getElementById('signupForm');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');

const usernameError = document.getElementById('usernameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  let isValid = true;
  

  usernameError.textContent = '';
  emailError.textContent = '';
  passwordError.textContent = '';

  if (username.value.trim().length < 3) {
    usernameError.textContent = 'Username must be at least 3 characters.';
    isValid = false;
  }
  else if (/^\d+$/.test(username.value)) {
  usernameError.textContent = 'Username cannot contain only numbers.';
  isValid = false;
}


  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email.value.trim())) {
    emailError.textContent = 'Please enter a valid email.';
    isValid = false;
  }

  if (password.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    isValid = false;
  }

  if (isValid) {
    alert('Signup successful!');
    window.location.href = "../form/index.html";
    form.reset();
  }
});


