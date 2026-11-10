// Simulador de Conservación de Energía Mecánica y Pista de Montaña Rusa (Física 10° y 11°)
// Modela la transformación mutua entre Energía Cinética (Ec), Potencial (Ep) y Térmica (Eterm)

export class EnergySimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.isPlaying = true;
    this.mass = 400; // kg
    this.friction = 0.0; // coef. 0 a 0.04
    this.gravity = 9.8; // m/s²

    // Parámetros de la pista
    this.s = 0; // Posición a lo largo de la pista (0 a 1)
    this.speed = 0; // m/s
    this.height = 25; // metros

    this.ec = 0; // Joules
    this.ep = 0;
    this.etherm = 0;
    this.etotal = 0;

    this.animationFrame = null;
    this.lastTime = performance.now();

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.initCoaster();
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 520;
    this.canvas.height = 280;
  }

  initCoaster() {
    this.s = 0.02;
    this.speed = 0;
    this.etherm = 0;
    this.updateTrackGeometry();
    this.etotal = this.ep;
    this.updateTelemetry();
  }

  setMass(m) {
    this.mass = Number(m);
    this.initCoaster();
  }

  setFriction(f) {
    this.friction = Number(f);
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  reset() {
    this.initCoaster();
  }

  // Función matemática de la curva de la pista
  getTrackHeight(u) {
    // Curva de montaña rusa con dos colinas y un valle profundo
    // u varía de 0 a 1
    const h1 = Math.cos(u * Math.PI * 3.5) * 10;
    const h2 = Math.sin(u * Math.PI * 2) * 6;
    const baseSlope = (1 - u) * 12;
    return Math.max(3, 14 + h1 * 0.7 + h2 * 0.5 + baseSlope);
  }

  updateTrackGeometry() {
    this.height = this.getTrackHeight(this.s);
    this.ep = this.mass * this.gravity * this.height;
    this.ec = 0.5 * this.mass * Math.pow(this.speed, 2);
    if (this.etotal === 0) this.etotal = this.ep;
  }

  updateTelemetry() {
    const ecEl = document.getElementById('energy-telemetry-ec');
    const epEl = document.getElementById('energy-telemetry-ep');
    const etotEl = document.getElementById('energy-telemetry-etot');
    const speedEl = document.getElementById('energy-telemetry-speed');

    if (ecEl) ecEl.textContent = `${Math.round(this.ec / 1000)} kJ`;
    if (epEl) epEl.textContent = `${Math.round(this.ep / 1000)} kJ`;
    if (etotEl) etotEl.textContent = `${Math.round(this.etotal / 1000)} kJ`;
    if (speedEl) speedEl.textContent = `${Math.abs(this.speed).toFixed(1)} m/s`;
  }

  startLoop() {
    const loop = (currentTime) => {
      const dt = Math.min((currentTime - this.lastTime) / 1000, 0.04);
      this.lastTime = currentTime;

      if (this.isPlaying) {
        this.stepPhysics(dt);
      }

      this.render();
      this.animationFrame = requestAnimationFrame(loop);
    };
    this.animationFrame = requestAnimationFrame(loop);
  }

  stepPhysics(dt) {
    const ds = 0.002;
    const hCurrent = this.getTrackHeight(this.s);
    const hNext = this.getTrackHeight(Math.min(1, this.s + ds));
    const slope = (hNext - hCurrent) / ds;

    // Aceleración tangencial a lo largo de la pista a_t = -g * sin(theta)
    const angle = Math.atan(slope * 0.05);
    let aTangential = -this.gravity * Math.sin(angle) * 3.2;

    // Fricción disipativa opuesta al movimiento
    if (this.friction > 0 && Math.abs(this.speed) > 0.1) {
      const frictionDecel = this.friction * this.gravity * Math.sign(this.speed) * 4.5;
      aTangential -= frictionDecel;
      this.etherm += this.friction * this.mass * this.gravity * Math.abs(this.speed) * dt;
    }

    this.speed += aTangential * dt;
    this.s += (this.speed * dt) * 0.04;

    // Rebote elástico en los extremos de la pista
    if (this.s >= 0.98) {
      this.s = 0.98;
      this.speed = -this.speed * 0.9;
    } else if (this.s <= 0.02) {
      this.s = 0.02;
      this.speed = -this.speed * 0.9;
    }

    this.updateTrackGeometry();
    this.updateTelemetry();
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    const trackLeft = 30;
    const trackRight = w - 160;
    const trackWidth = trackRight - trackLeft;
    const groundY = h - 30;

    // Dibujar postes de soporte de la pista
    ctx.strokeStyle = 'rgba(155, 114, 207, 0.25)';
    ctx.lineWidth = 1.5;
    for (let u = 0.1; u < 0.95; u += 0.12) {
      const px = trackLeft + u * trackWidth;
      const th = this.getTrackHeight(u);
      const py = groundY - th * 6.5;
      ctx.beginPath();
      ctx.moveTo(px, groundY);
      ctx.lineTo(px, py);
      ctx.stroke();
    }

    // Dibujar rieles de la pista
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let u = 0; u <= 1; u += 0.02) {
      const px = trackLeft + u * trackWidth;
      const th = this.getTrackHeight(u);
      const py = groundY - th * 6.5;
      if (u === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Carro en la posición actual
    const cartX = trackLeft + this.s * trackWidth;
    const cartY = groundY - this.height * 6.5;

    ctx.save();
    ctx.fillStyle = '#FFD166';
    ctx.shadowColor = '#FFD166';
    ctx.shadowBlur = 10;
    ctx.fillRect(cartX - 9, cartY - 10, 18, 10);

    // Ruedas
    ctx.fillStyle = '#4DEEEA';
    ctx.beginPath();
    ctx.arc(cartX - 6, cartY, 3, 0, Math.PI * 2);
    ctx.arc(cartX + 6, cartY, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Panel de Barras de Energía en tiempo real (derecha)
    const barX = w - 120;
    const barBaseY = h - 45;
    const maxBarHeight = 160;
    const totalE = Math.max(1, this.etotal);

    ctx.fillStyle = '#0B1D30';
    ctx.fillRect(barX - 15, 20, 115, h - 35);
    ctx.strokeStyle = 'rgba(77, 238, 234, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(barX - 15, 20, 115, h - 35);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '10px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ENERGÍA', barX + 42, 36);

    const drawBar = (bx, label, color, value) => {
      const barH = Math.min(maxBarHeight, (value / totalE) * maxBarHeight);
      ctx.fillStyle = 'rgba(16, 42, 67, 0.6)';
      ctx.fillRect(bx, barBaseY - maxBarHeight, 18, maxBarHeight);

      ctx.fillStyle = color;
      ctx.fillRect(bx, barBaseY - barH, 18, barH);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText(label, bx + 9, barBaseY + 12);
    };

    drawBar(barX, 'Ec', '#4DEEEA', this.ec);
    drawBar(barX + 26, 'Ep', '#9B72CF', this.ep);
    drawBar(barX + 52, 'Et', '#FFD166', this.etherm);
    drawBar(barX + 78, 'Tot', '#F2F5F7', this.ec + this.ep + this.etherm);
  }

  destroy() {
    if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
  }
}
