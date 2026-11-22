// Raindrop canvas effect
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.createElement("canvas");
  canvas.id = "rain-canvas";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let raindrops = [];
  let animationId = null;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  // Create raindrops
  function createDrops() {
    raindrops = [];
    const dropCount = Math.max(200, (canvas.width * canvas.height) / 2000);
    for (let i = 0; i < dropCount; i++) {
      raindrops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 20 + 10,
        speed: Math.random() * 5 + 2,
        thickness: Math.random() * 1 + 0.5,
      });
    }
  createDrops();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    raindrops.forEach((drop, i) => {
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x + drop.length * 0.3, drop.y + drop.length);
      ctx.strokeStyle = `rgba(181, 85, 198, ${0.3 + Math.random() * 0.4})`;
      ctx.lineWidth = drop.thickness;
      ctx.lineCap = "round";
      ctx.stroke();

      drop.y += drop.speed;
      drop.x += 0.5;

      if (drop.y > canvas.height + 100 || drop.x > canvas.width + 100) {
        drop.y = -10;
        drop.x = -10;
      }
    });

    animationId = requestAnimationFrame(animate);
  }

  animate();
});
