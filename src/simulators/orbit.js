// Simulador de Mecánica Orbital y Ley de Gravitación Universal
// Motor continuo en tiempo real con integración numérica simpléctica y vectores dinámicos

export class OrbitSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.isPlaying = true;
    this.gravityEnabled = true;
    this.showVectors = true;
    this.trailLength = 180;

    // Constante gravitacional efectiva y masa solar
    this.GM = 85000;

    // Estado del cuerpo central (Sol)
    this.sun = { x: 0, y: 0, radius: 16 };

    // Estado del planeta
    this.planet = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      radius: 6,
      mass: 1
    };

    // Historial de trayectoria
    this.trail = [];

    // Estado del apuntador (lanzador interactivo)
    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };
    this.dragCurrent = { x: 0, y: 0 };

    this.animationFrame = null;
    this.lastTime = performance.now();

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.initEvents();
    this.setPreset('circular');
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 480;
    this.canvas.height = 280;
    this.sun.x = this.canvas.width * 0.5;
    this.sun.y = this.canvas.height * 0.5;
  }

  setPreset(type) {
    this.trail = [];
    const cx = this.sun.x;
    const cy = this.sun.y;

    if (type === 'circular') {
      const r = 90;
      const v = Math.sqrt(this.GM / r);
      this.planet.x = cx + r;
      this.planet.y = cy;
      this.planet.vx = 0;
      this.planet.vy = -v;
      this.updateStatus('Órbita circular estable: la fuerza centrípeta equilibra la aceleración de la gravedad.');
    } else if (type === 'elliptic') {
      const r = 115;
      const v = Math.sqrt(this.GM / r) * 0.76;
      this.planet.x = cx + r;
      this.planet.y = cy;
      this.planet.vx = 0;
      this.planet.vy = -v;
      this.updateStatus('Órbita elíptica (Leyes de Kepler): la rapidez aumenta en el perihelio y disminuye en el afelio.');
    } else if (type === 'escape') {
      const r = 85;
      const v = Math.sqrt((2 * this.GM) / r) * 1.05;
      this.planet.x = cx + r;
      this.planet.y = cy;
      this.planet.vx = 0;
      this.planet.vy = -v;
      this.updateStatus('Velocidad de escape (trayectoria hiperbólica): la energía cinética supera la energía potencial gravitatoria.');
    } else if (type === 'fall') {
      const r = 100;
      this.planet.x = cx + r;
      this.planet.y = cy;
      this.planet.vx = 0;
      this.planet.vy = 0;
      this.updateStatus('Caída libre radial: sin velocidad tangencial, el planeta es atraído directamente al centro del Sol.');
    }

    this.updateTelemetry();
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  toggleGravity() {
    this.gravityEnabled = !this.gravityEnabled;
    if (!this.gravityEnabled) {
      this.updateStatus('Gravedad desactivada: el planeta continúa en línea recta con velocidad constante (Primera Ley de Newton).');
    } else {
      this.updateStatus('Gravedad restaurada: la fuerza central vuelve a curvar la trayectoria del planeta.');
    }
    return this.gravityEnabled;
  }

  toggleVectors() {
    this.showVectors = !this.showVectors;
    return this.showVectors;
  }

  updateStatus(msg) {
    const el = document.getElementById('orbit-telemetry-status');
    if (el) el.textContent = msg;
  }

  updateTelemetry() {
    const dx = this.planet.x - this.sun.x;
    const dy = this.planet.y - this.sun.y;
    const r = Math.sqrt(dx * dx + dy * dy);
    const speed = Math.sqrt(this.planet.vx * this.planet.vx + this.planet.vy * this.planet.vy);

    const distEl = document.getElementById('orbit-telemetry-dist');
    const speedEl = document.getElementById('orbit-telemetry-speed');
    const gravEl = document.getElementById('orbit-telemetry-grav');

    if (distEl) distEl.textContent = `${Math.round(r)} px`;
    if (speedEl) speedEl.textContent = `${speed.toFixed(1)} u/s`;
    if (gravEl) gravEl.textContent = this.gravityEnabled ? 'ACTIVA (1/r²)' : 'DESACTIVADA';
  }

  initEvents() {
    const getPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const startDrag = (e) => {
      const pos = getPos(e);
      this.isDragging = true;
      this.dragStart = pos;
      this.dragCurrent = pos;
    };

    const moveDrag = (e) => {
      if (!this.isDragging) return;
      this.dragCurrent = getPos(e);
    };

    const endDrag = () => {
      if (!this.isDragging) return;
      this.isDragging = false;

      // Calcular vector de lanzamiento
      const vx = (this.dragCurrent.x - this.dragStart.x) * 0.45;
      const vy = (this.dragCurrent.y - this.dragStart.y) * 0.45;

      this.planet.x = this.dragStart.x;
      this.planet.y = this.dragStart.y;
      this.planet.vx = vx;
      this.planet.vy = vy;
      this.trail = [];
      this.updateStatus('Lanzamiento personalizado en ejecución.');
    };

    this.canvas.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', moveDrag);
    window.addEventListener('mouseup', endDrag);

    this.canvas.addEventListener('touchstart', startDrag, { passive: true });
    window.addEventListener('touchmove', moveDrag, { passive: true });
    window.addEventListener('touchend', endDrag);
  }

  startLoop() {
    const loop = (currentTime) => {
      const dt = Math.min((currentTime - this.lastTime) / 1000, 0.05);
      this.lastTime = currentTime;

      if (this.isPlaying && !this.isDragging) {
        this.stepPhysics(dt);
      }

      this.render();
      this.animationFrame = requestAnimationFrame(loop);
    };
    this.animationFrame = requestAnimationFrame(loop);
  }

  stepPhysics(dt) {
    // Sub-pasos para estabilidad numérica simpléctica
    const substeps = 4;
    const subDt = dt / substeps;

    for (let s = 0; s < substeps; s++) {
      let ax = 0;
      let ay = 0;

      if (this.gravityEnabled) {
        const dx = this.sun.x - this.planet.x;
        const dy = this.sun.y - this.planet.y;
        const distSq = dx * dx + dy * dy;
        const dist = Math.sqrt(distSq);

        if (dist > this.sun.radius * 0.8) {
          const force = this.GM / distSq;
          ax = (dx / dist) * force;
          ay = (dy / dist) * force;
        } else {
          // Colisión o cercanía extrema con el Sol
          this.planet.vx *= 0.5;
          this.planet.vy *= 0.5;
        }
      }

      // Integración simpléctica (Euler-Cromer)
      this.planet.vx += ax * subDt;
      this.planet.vy += ay * subDt;
      this.planet.x += this.planet.vx * subDt;
      this.planet.y += this.planet.vy * subDt;
    }

    // Registrar rastro de trayectoria
    this.trail.push({ x: this.planet.x, y: this.planet.y });
    if (this.trail.length > this.trailLength) {
      this.trail.shift();
    }

    this.updateTelemetry();
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Fondo
    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    // Órbita circular de referencia cuando la gravedad está activa
    if (this.gravityEnabled) {
      ctx.strokeStyle = 'rgba(77, 238, 234, 0.15)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(this.sun.x, this.sun.y, 90, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Dibujar rastro orbital
    if (this.trail.length > 1) {
      ctx.strokeStyle = '#9B72CF';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(this.trail[0].x, this.trail[0].y);
      for (let i = 1; i < this.trail.length; i++) {
        ctx.lineTo(this.trail[i].x, this.trail[i].y);
      }
      ctx.stroke();
    }

    // Dibujar Sol central
    const sunGlow = ctx.createRadialGradient(this.sun.x, this.sun.y, 4, this.sun.x, this.sun.y, 40);
    sunGlow.addColorStop(0, '#FFD166');
    sunGlow.addColorStop(0.3, 'rgba(255, 209, 102, 0.45)');
    sunGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(this.sun.x, this.sun.y, 40, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(this.sun.x, this.sun.y, this.sun.radius, 0, Math.PI * 2);
    ctx.fill();

    // Etiqueta Sol
    ctx.fillStyle = '#FFD166';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SOL', this.sun.x, this.sun.y + 28);

    // Dibujar vector de arrastre interactivo (si está apuntando)
    if (this.isDragging) {
      ctx.strokeStyle = '#FFD166';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(this.dragStart.x, this.dragStart.y);
      ctx.lineTo(this.dragCurrent.x, this.dragCurrent.y);
      ctx.stroke();

      ctx.fillStyle = '#FFD166';
      ctx.beginPath();
      ctx.arc(this.dragStart.x, this.dragStart.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dibujar Planeta
    const px = this.isDragging ? this.dragStart.x : this.planet.x;
    const py = this.isDragging ? this.dragStart.y : this.planet.y;

    ctx.save();
    ctx.fillStyle = '#4DEEEA';
    ctx.shadowColor = '#4DEEEA';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(px, py, this.planet.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Vectores de velocidad y fuerza gravitatoria
    if (this.showVectors && !this.isDragging) {
      // Vector Velocidad (Cian)
      ctx.strokeStyle = '#4DEEEA';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + this.planet.vx * 1.4, py + this.planet.vy * 1.4);
      ctx.stroke();

      // Vector Fuerza Gravitatoria hacia el Sol (Amarillo)
      if (this.gravityEnabled) {
        const dx = this.sun.x - px;
        const dy = this.sun.y - py;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 5) {
          const forceMag = Math.min(35, (this.GM / (dist * dist)) * 0.15);
          ctx.strokeStyle = '#FFD166';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + (dx / dist) * forceMag, py + (dy / dist) * forceMag);
          ctx.stroke();
        }
      }
    }
  }

  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }
}
