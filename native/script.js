const VALID_LOGIN = 'admin';
const VALID_PASSWORD = 'admin123';
const form = document.getElementById('login-form');
const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const saveSession = document.getElementById('save-session');
const submitBtn = document.getElementById('submit-btn');
const messageEl = document.getElementById('message');
const loginError = document.getElementById('login-error');
const passwordError = document.getElementById('password-error');
const card = document.querySelector('.card');
const checkLogin = (val) => /^[a-zA-Z0-9_-]{3,}$/.test(val);
const checkPassword = (val) => val.length >= 6 && /[A-Za-z]/.test(val) && /\d/.test(val);

function shakeElement(el) {
  el.classList.add('shake');
  setTimeout(() => {
    el.classList.remove('shake');
  }, 400);
}

function setError(input, errorSpan, text) {
  errorSpan.textContent = text;
  input.classList.add('error');
  input.setAttribute('aria-invalid', 'true');
  shakeElement(input);
}

function clearError(input, errorSpan) {
  errorSpan.textContent = '';;
  input.classList.remove('error');
  input.removeAttribute('aria-invalid');
}

function showMessage(text, isSuccess) {
  messageEl.textContent = text;
  messageEl.className = isSuccess ? 'ok' : 'err';
}

if (sessionStorage.getItem('login')) {
  loginInput.value = sessionStorage.getItem('login');
  passwordInput.value = sessionStorage.getItem('password') || '';
  saveSession.checked = true;
  showMessage('Данные восстановлены из sessionStorage', true);
}

loginInput.addEventListener('input', () => clearError(loginInput, loginError));
passwordInput.addEventListener('input', () => clearError(passwordInput, passwordError));

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const login = loginInput.value.trim();
  const password = passwordInput.value;
  let hasError = false;

  if (!checkLogin(login)) {
    setError(loginInput, loginError, 'Минимум 3 символа: латиница, цифры, «_» или «-»');
    hasError = true;
  } 
  else {
    clearError(loginInput, loginError);
  }
  if (!checkPassword(password)) {
    setError(passwordInput, passwordError, 'Минимум 6 символов, из них буквы и цифры');
    hasError = true;
  } 
  else {
    clearError(passwordInput, passwordError);
  }
  if (hasError) {
    showMessage('Проверьте правильность заполнения полей', false);
    return;
  }
  submitBtn.disabled = true;
  submitBtn.classList.add('is-loading');
  submitBtn.textContent = 'Вход…';

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.classList.remove('is-loading');
    submitBtn.textContent = 'Войти';

    if (login===VALID_LOGIN && password===VALID_PASSWORD) {
      if (saveSession.checked) {
        sessionStorage.setItem('login', login);
        sessionStorage.setItem('password', password);
      } 
      else {
        sessionStorage.removeItem('login');
        sessionStorage.removeItem('password');
      }
      showMessage('Вход выполнен. Добро пожаловать, ' + login + '!', true);
    } 
    else {
      showMessage('Неверный логин или пароль', false);
      shakeElement(card);
    }
  }, 800);
});