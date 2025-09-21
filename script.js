// Toggle forms
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

loginBtn.addEventListener('click', () => {
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    loginBtn.classList.add('active');
    signupBtn.classList.remove('active');
});

signupBtn.addEventListener('click', () => {
    signupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    signupBtn.classList.add('active');
    loginBtn.classList.remove('active');
});

// Login form validation
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if(email && password) {
        document.getElementById('login-msg').textContent = "Login successful!";
        document.getElementById('login-msg').style.color = "green";
    } else {
        document.getElementById('login-msg').textContent = "Please enter all fields!";
        document.getElementById('login-msg').style.color = "red";
    }
});

// Signup form validation
signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('signup-username').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    
    if(username && email && password) {
        document.getElementById('signup-msg').textContent = "Signup successful!";
        document.getElementById('signup-msg').style.color = "green";
    } else {
        document.getElementById('signup-msg').textContent = "Please fill all fields!";
        document.getElementById('signup-msg').style.color = "red";
    }
});
