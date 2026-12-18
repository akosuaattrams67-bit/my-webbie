// contact form validation

const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMsg = document.getElementById('successMsg');

function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    if (message) {
        input.classList.add('invalid');
    } else {
        input.classList.remove('invalid');
    }
}

function isValidEmail(email) {
    // simple email check
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;
    successMsg.textContent = '';

    if (nameInput.value.trim() === '') {
        showError(nameInput, 'nameError', 'Please enter your name');
        valid = false;
    } else {
        showError(nameInput, 'nameError', '');
    }

    if (!isValidEmail(emailInput.value.trim())) {
        showError(emailInput, 'emailError', 'Please enter a valid email');
        valid = false;
    } else {
        showError(emailInput, 'emailError', '');
    }

    if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'messageError', 'Message should be at least 10 characters');
        valid = false;
    } else {
        showError(messageInput, 'messageError', '');
    }

    if (valid) {
        successMsg.textContent = 'Thanks ' + nameInput.value.trim() + '! We will get back to you soon.';
        form.reset();
    }
});
