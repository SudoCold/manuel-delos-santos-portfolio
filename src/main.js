const range = document.querySelector('#frequency');
const wavePath = document.querySelector('#wave-path');
const shadowPath = document.querySelector('#wave-shadow');
const graph = document.querySelector('#wave-graph');
const waveName = document.querySelector('#wave-name');
const frequencyValue = document.querySelector('#frequency-value');
const frequencyDisplay = document.querySelector('#frequency-display');
const waveforms = document.querySelectorAll('input[name="waveform"]');

// Intentionally static between interactions: no perpetual motion or polling.
function updateSignal() {
  const frequency = Number(range.value);
  const waveform = document.querySelector('input[name="waveform"]:checked').value;
  const points = [];
  for (let x = 0; x <= 500; x += 1) {
    const phase = (x / 500) * frequency;
    let value;
    if (waveform === 'square') value = (phase % 1) < 0.5 ? 1 : -1;
    else if (waveform === 'triangle') value = 1 - 4 * Math.abs((phase + 0.25) % 1 - 0.5);
    else value = Math.sin(phase * Math.PI * 2);
    points.push(`${x === 0 ? 'M' : 'L'}${x},${(120 - value * 76).toFixed(2)}`);
  }
  const path = points.join(' ');
  wavePath.setAttribute('d', path);
  shadowPath.setAttribute('d', path);
  const display = `${frequency.toFixed(1)} Hz`;
  frequencyValue.textContent = display;
  frequencyDisplay.textContent = display;
  range.setAttribute('aria-valuetext', `${frequency.toFixed(1)} hertz`);
  waveName.textContent = `${waveform.toUpperCase()} WAVE`;
  graph.setAttribute('aria-label', `${waveform[0].toUpperCase() + waveform.slice(1)} wave at ${frequency.toFixed(1)} hertz across one second, amplitude plus or minus one volt`);
}

range.addEventListener('input', updateSignal);
waveforms.forEach((radio) => radio.addEventListener('change', updateSignal));
updateSignal();
document.querySelector('.lab-controls').hidden = false;
document.querySelector('#year').textContent = String(new Date().getFullYear());

// Native anchor navigation works without JavaScript. Add section orientation
// when IntersectionObserver is available; never depend on it to show content.
if ('IntersectionObserver' in window) {
  const links = document.querySelectorAll('.nav-links a');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }, {rootMargin: '-15% 0px -55% 0px', threshold: 0});
  document.querySelectorAll('#home, #work, #about, #contact').forEach((section) => observer.observe(section));
}
