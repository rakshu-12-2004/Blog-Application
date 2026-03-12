// Live word count + read time estimate
const textarea = document.getElementById('content');
const counter  = document.getElementById('word-count');

function updateCount() {
  if (!textarea || !counter) return;
  const text  = textarea.value.trim();
  const words = text ? text.split(/\s+/).length : 0;
  const mins  = Math.max(1, Math.round(words / 200));
  counter.textContent = `${words.toLocaleString()} word${words !== 1 ? 's' : ''} · ~${mins} min read`;
}

if (textarea) {
  updateCount();
  textarea.addEventListener('input', updateCount);
}

// Subtle card entrance animation
document.querySelectorAll('.post-card').forEach((card, i) => {
  card.style.animationDelay = `${i * 0.06}s`;
  card.style.animation = 'fade-up 0.5s ease both';
});
