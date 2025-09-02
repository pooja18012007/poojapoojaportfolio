// Tab navigation
const tabs = document.querySelectorAll('#nav-tabs li');
const sections = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        tab.classList.add('active');
        const target = tab.getAttribute('data-tab');
        document.getElementById(target).classList.add('active');
    });
});

// Contact form submission handling
const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // You could add more validation here if needed

    formMessage.textContent = `Thank you, ${form.name.value}! Your message has been sent.`;

    form.reset();
});
