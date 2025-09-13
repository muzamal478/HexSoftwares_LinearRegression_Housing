// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Lazy Loading Observer
const images = document.querySelectorAll('img[loading="lazy"]');
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.src = entry.target.dataset.src || entry.target.src;
            observer.unobserve(entry.target);
        }
    });
});
images.forEach(img => observer.observe(img));

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Chart.js Interactive Scatter Plot (Actual vs Predicted with sample data)
const ctx = document.getElementById('scatterChart')?.getContext('2d');
if (ctx) {
    const actual = Array(100).fill().map((_, i) => Math.random() * 5);
    const predicted = actual.map(v => v + (Math.random() - 0.5) * 0.5);  // Simulated predictions
    const data = {
        datasets: [{
            label: 'Actual vs Predicted',
            data: actual.map((a, i) => ({x: a, y: predicted[i]})),
            backgroundColor: 'rgba(13, 110, 253, 0.6)',
            borderColor: '#0d6efd',
            pointRadius: 5
        }]
    };

    new Chart(ctx, {
        type: 'scatter',
        data: data,
        options: {
            animation: {
                duration: 1000,
                easing: 'easeInOutQuad'
            },
            scales: {
                x: {
                    title: { display: true, text: 'Actual Prices', color: '#e0e0e0' },
                    grid: { borderColor: '#333333' }
                },
                y: {
                    title: { display: true, text: 'Predicted Prices', color: '#e0e0e0' },
                    grid: { borderColor: '#333333' }
                }
            },
            plugins: {
                legend: { labels: { color: '#e0e0e0' } }
            }
        }
    });
}