// Simulador de Evaporación de Agua y Física Molecular
// Corrige el reinicio abrupto de partículas, implementando un motor de física continua a 60 FPS

export class EvaporationSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.isPlaying = false;
    this.temp = 50; // °C (10 a 100)
    this.wind = false;
    this.molecularView = false;
    this.waterVolume = 100; // 0 a 100 %

    // Partículas de vapor en vuelo
    this.vaporParticles = [];
    // Partículas de líquido en el charco
    this.liquidMolecules = [];
    this.initLiquidMolecules();

    this.animationFrame = null;
    this.lastTime = performance.now();

    // Redimensionamiento
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 480;
    this.canvas.height = 260;
  }

  initLiquidMolecules() {
    this.liquidMolecules = [];
    const count = 48;
    for (let i = 0; i < count; i++) {
      this.liquidMolecules.push({
        baseX: (i % 12) / 11, // Fracción 0 a 1
        row: Math.floor(i / 12),
        vx: 0,
        vy: 0,
        energy: Math.random()
      });
    }
  }

  setTemperature(newTemp) {
    this.temp = Number(newTemp);
    this.updateTelemetry();
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  toggleWind() {
    this.wind = !this.wind;
    return this.wind;
  }

  toggleMolecularView() {
    this.molecularView = !this.molecularView;
    return this.molecularView;
  }

  reset() {
    this.isPlaying = false;
    this.waterVolume = 100;
    this.vaporParticles = [];
    this.initLiquidMolecules();
    this.updateTelemetry();
  }

  updateTelemetry() {
    const volEl = document.getElementById('evap-telemetry-vol');
    const tempEl = document.getElementById('evap-telemetry-temp');
    const rateEl = document.getElementById('evap-telemetry-rate');
    if (volEl) volEl.textContent = `${Math.round(this.waterVolume)}%`;
    if (tempEl) tempEl.textContent = `${this.temp} °C`;
    if (rateEl) {
      const rate = ((this.temp / 100) * (this.wind ? 1.6 : 1.0)).toFixed(1);
      rateEl.textContent = `${rate} mL/min`;
    }
  }

  startLoop() {
    const loop = (currentTime) => {
      const dt = (currentTime - this.lastTime) / 1000;
      this.lastTime = currentTime;

      this.update(dt);
      this.render();

      this.animationFrame = requestAnimationFrame(loop);
    };
    this.animationFrame = requestAnimationFrame(loop);
  }

  update(dt) {
    if (this.isPlaying && this.waterVolume > 0) {
      // Reducción continua del volumen según temperatura y viento
      const evaporationRate = (this.temp / 100) * (this.wind ? 2.8 : 1.6) * dt;
      this.waterVolume = Math.max(0, this.waterVolume - evaporationRate);
      this.updateTelemetry();

      // Generar nuevas partículas de vapor desde la superficie libre
      const spawnChance = (this.temp / 100) * (this.wind ? 0.8 : 0.5);
      if (Math.random() < spawnChance && this.vaporParticles.length < 90) {
        const puddleWidth = this.canvas.width * 0.65 * (this.waterVolume / 100 + 0.3);
        const puddleCenterX = this.canvas.width * 0.5;
        const puddleY = this.canvas.height - 35 - (this.waterVolume * 0.25);

        this.vaporParticles.push({
          x: puddleCenterX + (Math.random() - 0.5) * puddleWidth * 0.85,
          y: puddleY,
          vx: (Math.random() - 0.5) * 20 + (this.wind ? 65 : 0),
          vy: -(25 + Math.random() * (this.temp * 0.8 + 20)),
          size: this.molecularView ? 3.5 : 2.5,
          opacity: 0.9,
          life: 0,
          maxLife: 2.2 + Math.random() * 1.5
        });
      }
    }

    // Actualizar partículas de vapor activas
    for (let i = this.vaporParticles.length - 1; i >= 0; i--) {
      const p = this.vaporParticles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.opacity = Math.max(0, 0.9 * (1 - p.life / p.maxLife));

      // Dispersión lateral por turbulencia
      p.vx += (Math.random() - 0.5) * 15 * dt;

      if (p.life >= p.maxLife || p.y < 10 || p.x > this.canvas.width + 20) {
        this.vaporParticles.splice(i, 1);
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Limpieza de fondo con gradiente nocturno
    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    // Fuente de radiación solar (Sol superior izquierdo)
    const sunRadius = 14 + (this.temp / 100) * 16;
    const sunX = 45;
    const sunY = 45;

    const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, sunRadius * 2.5);
    sunGlow.addColorStop(0, '#FFD166');
    sunGlow.addColorStop(0.4, 'rgba(255, 209, 102, 0.4)');
    sunGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius * 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
    ctx.fill();

    // Líneas dinámicas de viento cuando está activo
    if (this.wind) {
      ctx.strokeStyle = 'rgba(77, 238, 234, 0.35)';
      ctx.lineWidth = 1.5;
      const now = performance.now() * 0.002;
      for (let j = 0; j < 4; j++) {
        const offset = ((now * 90 + j * 90) % (w + 100)) - 50;
        const lineY = 60 + j * 35;
        ctx.beginPath();
        ctx.moveTo(offset, lineY);
        ctx.lineTo(offset + 60, lineY);
        ctx.stroke();
      }
    }

    // Suelo
    const groundY = h - 25;
    ctx.fillStyle = '#0B1D30';
    ctx.fillRect(0, groundY, w, 25);
    ctx.strokeStyle = 'rgba(242, 245, 247, 0.12)';
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();

    // Charco de agua líquida
    if (this.waterVolume > 0) {
      const puddleFraction = this.waterVolume / 100;
      const puddleWidth = w * (0.35 + puddleFraction * 0.35);
      const puddleHeight = 8 + puddleFraction * 24;
      const centerX = w * 0.5;
      const centerY = groundY - 2;

      // Forma elíptica del charco
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, puddleWidth * 0.5, puddleHeight * 0.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(16, 42, 67, 0.85)';
      ctx.fill();

      const waterGrad = ctx.createLinearGradient(0, centerY - puddleHeight * 0.5, 0, centerY + puddleHeight * 0.5);
      waterGrad.addColorStop(0, 'rgba(77, 238, 234, 0.7)');
      waterGrad.addColorStop(1, 'rgba(77, 238, 234, 0.35)');
      ctx.fillStyle = waterGrad;
      ctx.fill();
      ctx.strokeStyle = '#4DEEEA';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Representación molecular del agua líquida (agitación térmica)
      if (this.molecularView) {
        ctx.save();
        const thermalJitter = (this.temp / 100) * 2.2;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = 'rgba(77, 238, 234, 0.4)';
        ctx.lineWidth = 0.8;

        const leftBound = centerX - puddleWidth * 0.4;
        const spanX = puddleWidth * 0.8;

        this.liquidMolecules.forEach((mol, idx) => {
          const molX = leftBound + mol.baseX * spanX + (Math.random() - 0.5) * thermalJitter;
          const molY = centerY - (puddleHeight * 0.35) + (mol.row * 5) + (Math.random() - 0.5) * thermalJitter;

          ctx.beginPath();
          ctx.arc(molX, molY, 1.8, 0, Math.PI * 2);
          ctx.fill();

          // Puentes de hidrógeno ilustrativos con la partícula vecina
          if (idx > 0 && idx % 12 !== 0) {
            const prev = this.liquidMolecules[idx - 1];
            const prevX = leftBound + prev.baseX * spanX;
            const prevY = centerY - (puddleHeight * 0.35) + (prev.row * 5);
            ctx.beginPath();
            ctx.moveTo(molX, molY);
            ctx.lineTo(prevX, prevY);
            ctx.stroke();
          }
        });
        ctx.restore();
      }
    }

    // Partículas de vapor ascendente
    this.vaporParticles.forEach((p) => {
      ctx.save();
      ctx.fillStyle = `rgba(77, 238, 234, ${p.opacity})`;
      ctx.shadowColor = '#4DEEEA';
      ctx.shadowBlur = this.molecularView ? 6 : 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      // Si es vista molecular, dibujar la estructura H₂O básica (dos átomos de H satélites)
      if (this.molecularView) {
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x - 2.5, p.y - 1.5, 1.2, 0, Math.PI * 2);
        ctx.arc(p.x + 2.5, p.y - 1.5, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }
}
