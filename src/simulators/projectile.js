// Simulador de Tiro Parabólico y Balística Clásica (Física Grado 10°)
// Modela la independencia de movimientos en 2D y el impacto de la fricción del aire

export class ProjectileSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // Variables de control
    this.angle = 45; // grados
    this.v0 = 20; // m/s
    this.gravity = 9.8; // m/s²
    this.airResistance = 0; // coeficiente k

    // Estado de la simulación
    this.isPlaying = false;
    this.t = 0;
    this.x = 0;
    this.y = 0;
    this.vx = 0;
    this.vy = 0;

    // Rastro del vuelo actual y tiros previos
    this.currentTrail = [];
    this.previousTrails = [];

    // Resultados calculados
    this.maxHeight = 0;
    this.maxDistance = 0;
    this.flightTime = 0;

    this.scale = 8.5; // píxeles por metro
    this.origin = { x: 45, y: 0 };

    this.animationFrame = null;
    this.lastTime = performance.now();

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.calculateTheoretical();
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 520;
    this.canvas.height = 300;
    this.origin.y = this.canvas.height - 35;
  }

  setAngle(deg) {
    this.angle = Number(deg);
    this.calculateTheoretical();
  }

  setSpeed(v) {
    this.v0 = Number(v);
    this.calculateTheoretical();
  }

  setGravity(g) {
    this.gravity = Number(g);
    this.calculateTheoretical();
  }

  setAirResistance(k) {
    this.airResistance = Number(k);
    this.calculateTheoretical();
  }

  calculateTheoretical() {
    const rad = (this.angle * Math.PI) / 180;
    const g = this.gravity;
    const v0 = this.v0;

    if (this.airResistance === 0) {
      this.flightTime = (2 * v0 * Math.sin(rad)) / g;
      this.maxHeight = (Math.pow(v0 * Math.sin(rad), 2)) / (2 * g);
      this.maxDistance = (Math.pow(v0, 2) * Math.sin(2 * rad)) / g;
    }

    this.updateTelemetry();
  }

  updateTelemetry() {
    const angleEl = document.getElementById('proj-telemetry-angle');
    const hMaxEl = document.getElementById('proj-telemetry-hmax');
    const distEl = document.getElementById('proj-telemetry-dist');
    const timeEl = document.getElementById('proj-telemetry-time');

    if (angleEl) angleEl.textContent = `${this.angle}°`;
    if (hMaxEl) hMaxEl.textContent = `${this.maxHeight.toFixed(1)} m`;
    if (distEl) distEl.textContent = `${this.maxDistance.toFixed(1)} m`;
    if (timeEl) timeEl.textContent = `${this.flightTime.toFixed(2)} s`;
  }

  fire() {
    if (this.currentTrail.length > 0) {
      this.previousTrails.push([...this.currentTrail]);
      if (this.previousTrails.length > 3) this.previousTrails.shift();
    }

    const rad = (this.angle * Math.PI) / 180;
    this.x = 0;
    this.y = 0;
    this.vx = this.v0 * Math.cos(rad);
    this.vy = this.v0 * Math.sin(rad);
    this.t = 0;
    this.currentTrail = [{ x: 0, y: 0 }];
    this.isPlaying = true;
    this.maxHeight = 0;
  }

  clear() {
    this.isPlaying = false;
    this.x = 0;
    this.y = 0;
    this.currentTrail = [];
    this.previousTrails = [];
    this.calculateTheoretical();
  }

  startLoop() {
    const loop = (currentTime) => {
      const dt = Math.min((currentTime - this.lastTime) / 1000, 0.05);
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
    const substeps = 5;
    const subDt = dt / substeps;

    for (let s = 0; s < substeps; s++) {
      if (!this.isPlaying) break;

      const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
      // Fuerza de arrastre aerodinámico F_drag = -k * v²
      const dragX = -this.airResistance * speed * this.vx;
      const dragY = -this.airResistance * speed * this.vy;

      const ax = dragX;
      const ay = -this.gravity + dragY;

      this.vx += ax * subDt;
      this.vy += ay * subDt;
      this.x += this.vx * subDt;
      this.y += this.vy * subDt;
      this.t += subDt;

      if (this.y > this.maxHeight) {
        this.maxHeight = this.y;
      }

      // Condición de impacto contra el suelo (y <= 0)
      if (this.y <= 0 && this.t > 0.05) {
        this.y = 0;
        this.isPlaying = false;
        this.maxDistance = this.x;
        this.flightTime = this.t;
        this.updateTelemetry();
        break;
      }

      this.currentTrail.push({ x: this.x, y: this.y });
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ox = this.origin.x;
    const oy = this.origin.y;

    // Fondo
    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    // Cuadrícula métrica de referencia
    ctx.strokeStyle = 'rgba(77, 238, 234, 0.06)';
    ctx.lineWidth = 1;
    for (let xm = 0; xm * this.scale < w; xm += 10) {
      const px = ox + xm * this.scale;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, oy);
      ctx.stroke();

      if (xm > 0 && xm % 20 === 0) {
        ctx.fillStyle = '#94A3B8';
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillText(`${xm}m`, px - 8, oy + 15);
      }
    }

    // Suelo
    ctx.fillStyle = '#0B1D30';
    ctx.fillRect(0, oy, w, h - oy);
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, oy);
    ctx.lineTo(w, oy);
    ctx.stroke();

    // Trazos de disparos anteriores (atenuados)
    this.previousTrails.forEach((trail) => {
      if (trail.length > 1) {
        ctx.strokeStyle = 'rgba(155, 114, 207, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(ox + trail[0].x * this.scale, oy - trail[0].y * this.scale);
        for (let i = 1; i < trail.length; i++) {
          ctx.lineTo(ox + trail[i].x * this.scale, oy - trail[i].y * this.scale);
        }
        ctx.stroke();
      }
    });

    // Trazo del disparo actual
    if (this.currentTrail.length > 1) {
      ctx.strokeStyle = '#4DEEEA';
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ox + this.currentTrail[0].x * this.scale, oy - this.currentTrail[0].y * this.scale);
      for (let i = 1; i < this.currentTrail.length; i++) {
        ctx.lineTo(ox + this.currentTrail[i].x * this.scale, oy - this.currentTrail[i].y * this.scale);
      }
      ctx.stroke();
    }

    // Cañón lanzador
    const canonLength = 22;
    const rad = (this.angle * Math.PI) / 180;
    const cx = ox + Math.cos(rad) * canonLength;
    const cy = oy - Math.sin(rad) * canonLength;

    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(cx, cy);
    ctx.stroke();

    ctx.fillStyle = '#102A43';
    ctx.beginPath();
    ctx.arc(ox, oy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Proyectil en vuelo
    const projX = ox + this.x * this.scale;
    const projY = oy - this.y * this.scale;

    ctx.save();
    ctx.fillStyle = '#FFD166';
    ctx.shadowColor = '#FFD166';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(projX, projY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Vectores de velocidad (vx horizontal en cian, vy vertical en oro)
    if (this.isPlaying) {
      ctx.lineWidth = 1.5;
      // vx
      ctx.strokeStyle = '#4DEEEA';
      ctx.beginPath();
      ctx.moveTo(projX, projY);
      ctx.lineTo(projX + this.vx * 1.5, projY);
      ctx.stroke();

      // vy
      ctx.strokeStyle = '#FFD166';
      ctx.beginPath();
      ctx.moveTo(projX, projY);
      ctx.lineTo(projX, projY - this.vy * 1.5);
      ctx.stroke();
    }
  }

  destroy() {
    if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
  }
}
