const solarSystem = document.querySelector('.solar-system');
const demoCaption = document.querySelector('.demo-caption');

if (solarSystem) {
  solarSystem.addEventListener('click', () => {
    solarSystem.classList.toggle('paused');
    const paused = solarSystem.classList.contains('paused');
    demoCaption.textContent = paused
      ? 'Orbit motion paused. Click again to resume.'
      : 'Each planet uses position: absolute with offset properties.';
  });
}
