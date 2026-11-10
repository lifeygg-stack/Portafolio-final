// Simulador de Escala de pH y Neutralización Ácido-Base (Química 10° y 11°)
// Modela la concentración de hidronios [H₃O⁺] y oxhidrilos [OH⁻] y el indicador universal

export class PhScaleSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // Catálogo de sustancias cotidianas
    this.substances = {
      bateria: { name: 'Ácido de batería', basePh: 1.0, molesH: 0.1 },
      limon: { name: 'Jugo de limón', basePh: 2.4, molesH: 0.004 },
      cafe: { name: 'Café negro', basePh: 5.0, molesH: 0.00001 },
      leche: { name: 'Leche entera', basePh: 6.6, molesH: 2.5e-7 },
      agua: { name: 'Agua pura destilada', basePh: 7.0, molesH: 1e-7 },
      sangre: { name: 'Sangre humana', basePh: 7.4, molesH: 4e-8 },
      jabon: { name: 'Jabón de manos', basePh: 9.5, molesH: 3.16e-10 },
      amoniaco: { name: 'Amoníaco limpiador', basePh: 11.0, molesH: 1e-11 },
      lejia: { name: 'Lejía (NaOH)', basePh: 13.0, molesH: 1e-13 }
    };

    this.selectedKey = 'limon';
    this.volumeMl = 400; // mL
    this.dropsNeutralizer = 0; // gotas añadidas

    this.currentPh = 2.4;
    this.hConcentration = '4.0 × 10⁻³ M';
    this.ohConcentration = '2.5 × 10⁻¹² M';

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

  selectSubstance(key) {
    if (this.substances[key]) {
      this.selectedKey = key;
      this.dropsNeutralizer = 0;
      this.recalculate();
    }
  }

  setVolume(ml) {
    this.volumeMl = Number(ml);
    this.recalculate();
  }

  addNeutralizer(drops) {
    this.dropsNeutralizer = Number(drops);
    this.recalculate();
  }

  recalculate() {
    const sub = this.substances[this.selectedKey];
    const initialH = sub.molesH * (this.volumeMl / 1000);

    // Cada gota de neutralizador aporta 0.0002 moles de base (si pH < 7) o ácido (si pH > 7)
    let netMolesH = initialH;
    if (sub.basePh < 7) {
      netMolesH = Math.max(1e-14, initialH - this.dropsNeutralizer * 0.00015);
    } else {
      netMolesH = Math.min(1.0, initialH + this.dropsNeutralizer * 0.00015);
    }

    const molarityH = netMolesH / (this.volumeMl / 1000);
    this.currentPh = Math.max(0.1, Math.min(14.0, -Math.log10(molarityH)));
    const molarityOH = 1e-14 / molarityH;

    this.hConcentration = molarityH < 0.001 ? molarityH.toExponential(2) + ' M' : molarityH.toFixed(4) + ' M';
    this.ohConcentration = molarityOH.toExponential(2) + ' M';

    this.updateTelemetry();
    this.render();
  }

  updateTelemetry() {
    const phEl = document.getElementById('ph-telemetry-val');
    const typeEl = document.getElementById('ph-telemetry-type');
    const hEl = document.getElementById('ph-telemetry-h');
    const ohEl = document.getElementById('ph-telemetry-oh');

    if (phEl) phEl.textContent = this.currentPh.toFixed(2);
    if (typeEl) {
      if (this.currentPh < 6.8) typeEl.textContent = 'DISOLUCIÓN ÁCIDA ([H⁺] > [OH⁻])';
      else if (this.currentPh > 7.2) typeEl.textContent = 'DISOLUCIÓN BÁSICA / ALCALINA ([OH⁻] > [H⁺])';
      else typeEl.textContent = 'DISOLUCIÓN NEUTRA ([H⁺] ≈ [OH⁻])';
    }
    if (hEl) hEl.textContent = `[H₃O⁺] = ${this.hConcentration}`;
    if (ohEl) ohEl.textContent = `[OH⁻] = ${this.ohConcentration}`;
  }

  // Color del indicador universal de pH
  getUniversalColor(ph) {
    if (ph < 3) return 'rgba(239, 68, 68, 0.75)'; // Rojo
    if (ph < 5) return 'rgba(249, 115, 22, 0.75)'; // Naranja
    if (ph < 6.5) return 'rgba(234, 179, 8, 0.75)'; // Amarillo
    if (ph < 7.5) return 'rgba(34, 197, 94, 0.75)'; // Verde neutro
    if (ph < 9) return 'rgba(6, 182, 212, 0.75)'; // Turquesa
    if (ph < 11.5) return 'rgba(59, 130, 246, 0.75)'; // Azul
    return 'rgba(168, 85, 247, 0.75)'; // Púrpura intenso
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    // Vaso de precipitado (Beaker)
    const beakerX = 55;
    const beakerY = 40;
    const beakerW = 160;
    const beakerH = h - 65;

    // Altura del líquido según volumen (100 a 800 mL)
    const liquidH = (this.volumeMl / 800) * (beakerH - 25);
    const liquidY = beakerY + beakerH - liquidH;

    // Líquido con color de pH
    ctx.fillStyle = this.getUniversalColor(this.currentPh);
    ctx.fillRect(beakerX + 4, liquidY, beakerW - 8, liquidH);

    // Contorno de vidrio del vaso
    ctx.strokeStyle = 'rgba(77, 238, 234, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(beakerX - 8, beakerY); // Pico vertedor
    ctx.lineTo(beakerX, beakerY);
    ctx.lineTo(beakerX, beakerY + beakerH);
    ctx.lineTo(beakerX + beakerW, beakerY + beakerH);
    ctx.lineTo(beakerX + beakerW, beakerY);
    ctx.stroke();

    // Marcas de graduación del vaso (200, 400, 600 mL)
    ctx.strokeStyle = 'rgba(242, 245, 247, 0.35)';
    ctx.lineWidth = 1;
    [200, 400, 600].forEach((v) => {
      const my = beakerY + beakerH - (v / 800) * (beakerH - 25);
      ctx.beginPath();
      ctx.moveTo(beakerX + 4, my);
      ctx.lineTo(beakerX + 22, my);
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillText(`${v}ml`, beakerX + 26, my + 3);
    });

    // Sensor de pH sumergido
    const probeX = beakerX + beakerW * 0.55;
    const probeY = beakerY + 15;
    const probeH = beakerH * 0.75;

    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(probeX - 4, probeY - 15, 8, probeH);
    ctx.fillStyle = '#4DEEEA';
    ctx.beginPath();
    ctx.arc(probeX, probeY + probeH, 5, 0, Math.PI * 2);
    ctx.fill();

    // Medidor digital de pH (derecha)
    const meterX = w - 195;
    const meterY = 40;
    const meterW = 165;
    const meterH = 95;

    ctx.fillStyle = '#0B1D30';
    ctx.fillRect(meterX, meterY, meterW, meterH);
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(meterX, meterY, meterW, meterH);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '10px "Space Grotesk", sans-serif';
    ctx.fillText('SENSOR DIGITAL DE pH', meterX + 15, meterY + 22);

    ctx.fillStyle = '#4DEEEA';
    ctx.font = '32px "JetBrains Mono", monospace';
    ctx.fillText(this.currentPh.toFixed(2), meterX + 15, meterY + 62);

    // Cable del sensor
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(probeX, probeY - 15);
    ctx.bezierCurveTo(probeX + 20, 10, meterX - 20, 20, meterX, meterY + 20);
    ctx.stroke();

    // Barra de referencia de la escala (0 a 14) en la parte inferior derecha
    const scaleX = w - 195;
    const scaleY = 175;
    const scaleW = 165;
    const scaleH = 14;

    const grad = ctx.createLinearGradient(scaleX, 0, scaleX + scaleW, 0);
    grad.addColorStop(0, '#EF4444');
    grad.addColorStop(0.25, '#F97316');
    grad.addColorStop(0.5, '#22C55E');
    grad.addColorStop(0.75, '#3B82F6');
    grad.addColorStop(1, '#A855F7');
    ctx.fillStyle = grad;
    ctx.fillRect(scaleX, scaleY, scaleW, scaleH);

    // Marcador del pH actual en la barra
    const markerX = scaleX + (this.currentPh / 14) * scaleW;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(markerX, scaleY - 3);
    ctx.lineTo(markerX - 4, scaleY - 9);
    ctx.lineTo(markerX + 4, scaleY - 9);
    ctx.fill();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '8px "JetBrains Mono", monospace';
    ctx.fillText('0 (Ácido)', scaleX, scaleY + 24);
    ctx.fillText('7 (Neutro)', scaleX + 55, scaleY + 24);
    ctx.fillText('14 (Base)', scaleX + 115, scaleY + 24);
  }
}
