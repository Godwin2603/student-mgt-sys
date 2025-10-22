const form = document.getElementById('loginForm');
const username = document.getElementById('username');
const password = document.getElementById('password');

const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  let isValid = true;
  

  usernameError.textContent = '';
  passwordError.textContent = '';

  if (username.value.trim().length < 3) {
    usernameError.textContent = 'Username must be at least 3 characters.';
    isValid = false;
  }
  else if (/^\d+$/.test(username.value)) {
  usernameError.textContent = 'Username cannot contain only numbers.';
  isValid = false;
}

  if (password.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    isValid = false;
  }

  if (isValid) {
    alert('Login successful!');
    window.location.href = "../form/index.html";
    form.reset();
  }
});


