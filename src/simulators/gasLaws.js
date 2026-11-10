// Simulador de Leyes de los Gases Ideales y Pistón Cinético (Física y Química 9° y 10°)
// Modela la presión como colisiones moleculares continuas según P·V = n·R·T

export class GasLawsSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.volume = 6.0; // Litros (2.0 a 10.0)
    this.temp = 300; // Kelvin (150 a 600)
    this.particleCount = 50; // Moléculas
    this.pressure = 1.0; // atm

    this.particles = [];
    this.initParticles();

    this.animationFrame = null;
    this.lastTime = performance.now();

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.updatePressure();
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 520;
    this.canvas.height = 280;
  }

  initParticles() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      const speed = Math.sqrt(this.temp) * 0.45;
      const angle = Math.random() * Math.PI * 2;
      this.particles.push({
        x: 40 + Math.random() * 150,
        y: 40 + Math.random() * 180,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 3.5
      });
    }
  }

  setVolume(newVol) {
    this.volume = Number(newVol);
    this.updatePressure();
  }

  setTemp(newTemp) {
    this.temp = Number(newTemp);
    // Ajustar velocidad de las moléculas existentes según nueva energía cinética
    const speedFactor = Math.sqrt(this.temp) * 0.45;
    this.particles.forEach((p) => {
      const currentSpeed = Math.sqrt(p.vx * p.vx + p.vy * p.vy) || 1;
      p.vx = (p.vx / currentSpeed) * speedFactor;
      p.vy = (p.vy / currentSpeed) * speedFactor;
    });
    this.updatePressure();
  }

  setParticleCount(count) {
    this.particleCount = Number(count);
    this.initParticles();
    this.updatePressure();
  }

  updatePressure() {
    // P = (N * k * T) / V
    // Calibrado para que 50 partículas a 300 K en 6 L den 1.0 atm
    const k = 6.0 / (50 * 300);
    this.pressure = (this.particleCount * k * this.temp) / this.volume;

    const pressEl = document.getElementById('gas-telemetry-press');
    const volEl = document.getElementById('gas-telemetry-vol');
    const tempEl = document.getElementById('gas-telemetry-temp');
    const countEl = document.getElementById('gas-telemetry-count');

    if (pressEl) pressEl.textContent = `${this.pressure.toFixed(2)} atm`;
    if (volEl) volEl.textContent = `${this.volume.toFixed(1)} L`;
    if (tempEl) tempEl.textContent = `${this.temp} K`;
    if (countEl) countEl.textContent = `${this.particleCount}`;
  }

  startLoop() {
    const loop = (currentTime) => {
      const dt = Math.min((currentTime - this.lastTime) / 1000, 0.04);
      this.lastTime = currentTime;

      this.stepPhysics(dt);
      this.render();

      this.animationFrame = requestAnimationFrame(loop);
    };
    this.animationFrame = requestAnimationFrame(loop);
  }

  stepPhysics(dt) {
    // Dimensiones del cilindro contenedor
    const left = 35;
    const top = 35;
    const bottom = this.canvas.height - 35;
    const maxPistonWidth = this.canvas.width * 0.65;
    // Ancho del pistón proporcional al volumen (2 a 10 L)
    const right = left + (this.volume / 10) * maxPistonWidth;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.x += p.vx * dt * 4;
      p.y += p.vy * dt * 4;

      // Colisiones elásticas con las paredes fijas
      if (p.x - p.radius < left) {
        p.x = left + p.radius;
        p.vx = -p.vx;
      }
      if (p.y - p.radius < top) {
        p.y = top + p.radius;
        p.vy = -p.vy;
      }
      if (p.y + p.radius > bottom) {
        p.y = bottom - p.radius;
        p.vy = -p.vy;
      }
      // Colisión con el pistón móvil
      if (p.x + p.radius > right) {
        p.x = right - p.radius;
        p.vx = -p.vx;
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    const left = 35;
    const top = 35;
    const bottom = h - 35;
    const cylinderHeight = bottom - top;
    const maxPistonWidth = w * 0.65;
    const right = left + (this.volume / 10) * maxPistonWidth;

    // Interior del cilindro (cámara de gas)
    ctx.fillStyle = 'rgba(16, 42, 67, 0.7)';
    ctx.fillRect(left, top, right - left, cylinderHeight);

    // Paredes del cilindro (vidrio/metal reforzado)
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(left + maxPistonWidth + 10, top);
    ctx.lineTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(left + maxPistonWidth + 10, bottom);
    ctx.stroke();

    // Partículas de gas
    ctx.fillStyle = '#4DEEEA';
    this.particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // Émbolo / Pistón móvil
    ctx.fillStyle = '#FFD166';
    ctx.fillRect(right, top - 4, 12, cylinderHeight + 8);

    // Vástago de conexión del pistón
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(right + 12, top + cylinderHeight * 0.5 - 6, 40, 12);

    // Manómetro circular a la derecha
    const gaugeX = w - 85;
    const gaugeY = 100;
    const gaugeR = 45;

    ctx.fillStyle = '#0B1D30';
    ctx.beginPath();
    ctx.arc(gaugeX, gaugeY, gaugeR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Escala del manómetro (0 a 4 atm)
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('0', gaugeX - 28, gaugeY + 15);
    ctx.fillText('2', gaugeX, gaugeY - 26);
    ctx.fillText('4', gaugeX + 28, gaugeY + 15);
    ctx.fillText('atm', gaugeX, gaugeY + 22);

    // Aguja indicadora
    const clampedP = Math.min(4, Math.max(0, this.pressure));
    const needleAngle = Math.PI * 0.75 + (clampedP / 4) * Math.PI * 1.5;
    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gaugeX, gaugeY);
    ctx.lineTo(gaugeX + Math.cos(needleAngle) * 32, gaugeY + Math.sin(needleAngle) * 32);
    ctx.stroke();

    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(gaugeX, gaugeY, 4, 0, Math.PI * 2);
    ctx.fill();

    // Tubo conector entre cámara y manómetro
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(left + (right - left) * 0.5, top);
    ctx.lineTo(left + (right - left) * 0.5, 18);
    ctx.lineTo(gaugeX, 18);
    ctx.lineTo(gaugeX, gaugeY - gaugeR);
    ctx.stroke();
  }

  destroy() {
    if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
  }
}
