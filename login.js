  document.addEventListener('DOMContentLoaded', () => {
            const loginForm = document.getElementById('login-form');
            const signupForm = document.getElementById('signup-form');
            const showSignupBtn = document.getElementById('show-signup');
            const showLoginBtn = document.getElementById('show-login');

            showSignupBtn.addEventListener('click', () => {
                loginForm.style.display = 'none';
                signupForm.style.display = 'block';
            });

            showLoginBtn.addEventListener('click', () => {
                signupForm.style.display = 'none';
                loginForm.style.display = 'block';
            });
        });
function login() {
    window.location.href = "home_with_logout.html";
}
// Import the functions you need from the SDKs you need
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
        import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
        
        // Your web app's Firebase configuration
        const firebaseConfig = {
            apiKey: "AIzaSyDkso0vPifpNGoXB81VlL2XDe9uxxm_gAM",
            authDomain: "random-guys-fb40a.firebaseapp.com",
            projectId: "random-guys-fb40a",
            storageBucket: "random-guys-fb40a.appspot.com",
            messagingSenderId: "231173562418",
            appId: "1:231173562418:web:25a2ace819bd9dfb98dc2b",
            measurementId: "G-7237FXWPRF"
        };

        // Initialize Firebase
        const app = initializeApp(firebaseConfig);
        const auth = getAuth(app);

        // --- Form Toggling Logic ---
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        const resetForm = document.getElementById('reset-form');
        
        const showSignupBtn = document.getElementById('show-signup');
        const showLoginFromSignupBtn = document.getElementById('show-login-from-signup');
        const showLoginFromResetBtn = document.getElementById('show-login-from-reset');
        const showResetBtn = document.getElementById('show-reset');

        const loginMessage = document.getElementById('login-message');
        const signupMessage = document.getElementById('signup-message');
        const resetMessage = document.getElementById('reset-message');

        function showMessage(element, message, isSuccess) {
            element.textContent = message;
            element.className = 'message-box';
            element.classList.add(isSuccess ? 'success' : 'error');
            element.style.display = 'block';
        }

        function showForm(formToShow) {
            loginForm.style.display = 'none';
            signupForm.style.display = 'none';
            resetForm.style.display = 'none';
            formToShow.style.display = 'block';
        }

        showSignupBtn.addEventListener('click', () => showForm(signupForm));
        showLoginFromSignupBtn.addEventListener('click', () => showForm(loginForm));
        showLoginFromResetBtn.addEventListener('click', () => showForm(loginForm));
        showResetBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showForm(resetForm);
        });

        // --- Firebase Signup Logic ---
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;

            createUserWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    signupForm.reset();
                    showMessage(signupMessage, 'Account created successfully! You can now log in.', true);
                    setTimeout(() => {
                        showForm(loginForm);
                        signupMessage.style.display = 'none';
                    }, 2000);
                })
                .catch((error) => {
                    showMessage(signupMessage, error.message, false);
                });
        });

        // --- Firebase Login Logic ---
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            signInWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    showMessage(loginMessage, 'Login successful! Redirecting...', true);
                    setTimeout(() => {
                        window.location.href = 'home_with_logout.html';
                    }, 1500);
                })
                .catch((error) => {
                    showMessage(loginMessage, error.message, false);
                });
        });

        // --- Firebase Password Reset Logic ---
        resetForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('reset-email').value;

            sendPasswordResetEmail(auth, email)
                .then(() => {
                    resetForm.reset();
                    showMessage(resetMessage, 'Password reset email sent! Check your inbox.', true);
                })
                .catch((error) => {
                    showMessage(resetMessage, error.message, false);
                });
        });