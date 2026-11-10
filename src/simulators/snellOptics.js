// Simulador de Refracción de la Luz y Ley de Snell (Física 9° y 11°)
// Modela la refracción, reflexión y reflexión interna total según n₁·sin(θ₁) = n₂·sin(θ₂)

export class SnellOpticsSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // Catálogo de medios ópticos
    this.media = {
      aire: { name: 'Aire', n: 1.00, color: 'rgba(7, 17, 31, 0.4)' },
      agua: { name: 'Agua', n: 1.33, color: 'rgba(77, 238, 234, 0.15)' },
      vidrio: { name: 'Vidrio Crown', n: 1.52, color: 'rgba(155, 114, 207, 0.22)' },
      diamante: { name: 'Diamante', n: 2.42, color: 'rgba(255, 209, 102, 0.25)' }
    };

    this.medium1Key = 'aire';
    this.medium2Key = 'agua';
    this.theta1Deg = 45; // Ángulo incidente respecto a la normal (grados)

    this.theta2Deg = 0;
    this.criticalAngleDeg = null;
    this.isTotalReflection = false;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.recalculate();
    this.render();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 520;
    this.canvas.height = 280;
    this.render();
  }

  setAngle(deg) {
    this.theta1Deg = Number(deg);
    this.recalculate();
  }

  setMedium1(key) {
    if (this.media[key]) {
      this.medium1Key = key;
      this.recalculate();
    }
  }

  setMedium2(key) {
    if (this.media[key]) {
      this.medium2Key = key;
      this.recalculate();
    }
  }

  recalculate() {
    const n1 = this.media[this.medium1Key].n;
    const n2 = this.media[this.medium2Key].n;
    const theta1Rad = (this.theta1Deg * Math.PI) / 180;

    // Ángulo crítico para reflexión total interna (cuando n1 > n2)
    if (n1 > n2) {
      this.criticalAngleDeg = (Math.asin(n2 / n1) * 180) / Math.PI;
    } else {
      this.criticalAngleDeg = null;
    }

    const sinTheta2 = (n1 / n2) * Math.sin(theta1Rad);

    if (sinTheta2 > 1.0) {
      // Reflexión total interna
      this.isTotalReflection = true;
      this.theta2Deg = null;
    } else {
      this.isTotalReflection = false;
      this.theta2Deg = (Math.asin(sinTheta2) * 180) / Math.PI;
    }

    this.updateTelemetry();
    this.render();
  }

  updateTelemetry() {
    const theta1El = document.getElementById('snell-telemetry-t1');
    const theta2El = document.getElementById('snell-telemetry-t2');
    const n1El = document.getElementById('snell-telemetry-n1');
    const n2El = document.getElementById('snell-telemetry-n2');
    const statusEl = document.getElementById('snell-telemetry-status');

    if (theta1El) theta1El.textContent = `${this.theta1Deg}°`;
    if (theta2El) {
      theta2El.textContent = this.isTotalReflection ? 'NO REFRACTA (RTI)' : `${this.theta2Deg.toFixed(1)}°`;
    }
    if (n1El) n1El.textContent = `${this.media[this.medium1Key].name} (n = ${this.media[this.medium1Key].n})`;
    if (n2El) n2El.textContent = `${this.media[this.medium2Key].name} (n = ${this.media[this.medium2Key].n})`;

    if (statusEl) {
      if (this.isTotalReflection) {
        statusEl.textContent = `REFLEXIÓN TOTAL INTERNA: θ₁ (${this.theta1Deg}°) > θ_crítico (${this.criticalAngleDeg.toFixed(1)}°)`;
      } else if (this.criticalAngleDeg) {
        statusEl.textContent = `Ángulo crítico del medio = ${this.criticalAngleDeg.toFixed(1)}°`;
      } else {
        statusEl.textContent = `La luz pasa a un medio ópticamente más denso y se desvía hacia la normal.`;
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;

    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    // Fondo del Medio 1 (superior)
    ctx.fillStyle = this.media[this.medium1Key].color;
    ctx.fillRect(0, 0, w, cy);

    // Fondo del Medio 2 (inferior)
    ctx.fillStyle = this.media[this.medium2Key].color;
    ctx.fillRect(0, cy, w, cy);

    // Línea de frontera horizontal entre medios
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.stroke();

    // Línea normal vertical punteada
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.5)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, 15);
    ctx.lineTo(cx, h - 15);
    ctx.stroke();
    ctx.setLineDash([]);

    // Etiquetas de los medios
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '10px "Space Grotesk", sans-serif';
    ctx.fillText(`${this.media[this.medium1Key].name} (n₁ = ${this.media[this.medium1Key].n})`, 20, 28);
    ctx.fillText(`${this.media[this.medium2Key].name} (n₂ = ${this.media[this.medium2Key].n})`, 20, cy + 24);

    // Rayo incidente (origen en el cuadrante superior izquierdo)
    const rayLength = 120;
    const theta1Rad = (this.theta1Deg * Math.PI) / 180;
    const incX = cx - Math.sin(theta1Rad) * rayLength;
    const incY = cy - Math.cos(theta1Rad) * rayLength;

    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#FFD166';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(incX, incY);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Rayo reflejado (cuadrante superior derecho, ángulo igual a theta1)
    const refX = cx + Math.sin(theta1Rad) * rayLength;
    const refY = cy - Math.cos(theta1Rad) * rayLength;

    const refOpacity = this.isTotalReflection ? 1.0 : 0.35;
    ctx.strokeStyle = `rgba(255, 209, 102, ${refOpacity})`;
    ctx.lineWidth = this.isTotalReflection ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(refX, refY);
    ctx.stroke();

    // Rayo refractado (en el medio 2 inferior) si no hay reflexión total
    if (!this.isTotalReflection && this.theta2Deg !== null) {
      const theta2Rad = (this.theta2Deg * Math.PI) / 180;
      const refrX = cx + Math.sin(theta2Rad) * rayLength;
      const refrY = cy + Math.cos(theta2Rad) * rayLength;

      ctx.strokeStyle = '#4DEEEA';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#4DEEEA';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(refrX, refrY);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Arco del ángulo refractado theta2
      ctx.strokeStyle = '#4DEEEA';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 32, Math.PI * 0.5, Math.PI * 0.5 + theta2Rad);
      ctx.stroke();
    }

    // Arco del ángulo incidente theta1
    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 32, Math.PI * 1.5 - theta1Rad, Math.PI * 1.5);
    ctx.stroke();

    // Punto central de incidencia
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}
