document.addEventListener('DOMContentLoaded', () => {
  // Update navigation highlight
  const path = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('.sidebar nav a');
  navLinks.forEach(link => {
    if (link.getAttribute('href') === path) {
      link.style.color = "var(--accent)";
      link.style.fontWeight = "bold";
    }
  });

  // Simple Progress Bar Logic
  const progressContainer = document.querySelector('.progress');
  if (progressContainer) {
    const steps = progressContainer.querySelectorAll('.step');
    // Extracts the week number from the filename (e.g., week1.html -> 1)
    const weekNum = parseInt(path.replace('week', '').replace('.html', ''), 10);
    
    if (!isNaN(weekNum)) {
      steps.forEach((step, i) => {
        if (i < weekNum) step.classList.add('active');
      });
    }
  }
});
