const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
document.getElementById('year').textContent = new Date().getFullYear();

const metricObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || entry.target.dataset.done) return;
    entry.target.dataset.done = 'true';
    const target = Number(entry.target.dataset.count);
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      entry.target.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 210);
  });
}, { threshold: 0.7 });

document.querySelectorAll('[data-count]').forEach((metric) => metricObserver.observe(metric));
