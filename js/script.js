// mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('show');
});

// back to top button - only show after scrolling down a bit
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0 });
});

// newsletter form (only on home page)
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('newsletterEmail').value;

        // save emails in localStorage for now (no backend yet)
        let subscribers = JSON.parse(localStorage.getItem('akoveSubscribers')) || [];

        if (subscribers.includes(email)) {
            document.getElementById('newsletterMsg').textContent = 'You are already subscribed!';
        } else {
            subscribers.push(email);
            localStorage.setItem('akoveSubscribers', JSON.stringify(subscribers));
            document.getElementById('newsletterMsg').textContent = 'Thanks for subscribing! Use code AKOVE10 at checkout.';
        }

        newsletterForm.reset();
    });
}
