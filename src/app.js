// Controlador Principal de la Aplicación Web: El Universo de las Preguntas
// Gestiona el recorrido editorial, las subpáginas y los laboratorios de simulación

import { CHAPTERS_DATA } from './data/chaptersData.js';
import { LAB_SIMULATORS_DATA } from './data/labData.js';
import { NotebookManager } from './components/notebook.js';
import { EvaporationSimulator } from './simulators/evaporation.js';
import { OrbitSimulator } from './simulators/orbit.js';
import { ProjectileSimulator } from './simulators/projectile.js';
import { GasLawsSimulator } from './simulators/gasLaws.js';
import { EnergySimulator } from './simulators/energy.js';
import { PhScaleSimulator } from './simulators/phScale.js';
import { SnellOpticsSimulator } from './simulators/snellOptics.js';

class AppController {
  constructor() {
    this.currentView = 'editorial'; // 'editorial' o 'lab'
    this.activeLabSim = 'projectile';
    this.selectedGradeFilter = 'all';

    this.notebook = new NotebookManager();
    window.notebookManager = this.notebook;

    this.simulators = {};
  }

  init() {
    this.setupNavigation();
    this.setupProgressBar();
    this.setupEditorialChapters();
    this.setupInitialSimulators();
    this.setupLabView();
    this.notebook.updateBadge();
  }

  // Barra de progreso de lectura superior
  setupProgressBar() {
    const bar = document.getElementById('top-reading-progress');
    if (!bar) return;

    window.addEventListener('scroll', () => {
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalH > 0 ? (window.scrollY / totalH) * 100 : 0;
      bar.style.width = `${progress}%`;
    });
  }

  // Enrutamiento de vistas entre el Recorrido Editorial y el Laboratorio de Grados 9°-11°
  setupNavigation() {
    const navEditorialBtns = document.querySelectorAll('[data-nav-view="editorial"]');
    const navLabBtns = document.querySelectorAll('[data-nav-view="lab"]');

    navEditorialBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchView('editorial');
      });
    });

    navLabBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchView('lab');
      });
    });

    // Botón del cuaderno
    const openNotebookBtn = document.getElementById('open-notebook-btn');
    const closeNotebookBtn = document.getElementById('close-notebook-btn');
    const saveNoteBtn = document.getElementById('save-new-note-btn');
    const exportNotesBtn = document.getElementById('export-notes-btn');

    if (openNotebookBtn) openNotebookBtn.addEventListener('click', () => this.notebook.open());
    if (closeNotebookBtn) closeNotebookBtn.addEventListener('click', () => this.notebook.close());
    if (exportNotesBtn) exportNotesBtn.addEventListener('click', () => this.notebook.exportNotes());

    if (saveNoteBtn) {
      saveNoteBtn.addEventListener('click', () => {
        const input = document.getElementById('notebook-new-note-input');
        if (input && input.value.trim()) {
          this.notebook.saveNote(input.value, 'Reflexión');
          input.value = '';
        }
      });
    }
  }

  switchView(viewName) {
    this.currentView = viewName;
    const editorialView = document.getElementById('view-editorial');
    const labView = document.getElementById('view-laboratory');

    if (viewName === 'lab') {
      if (editorialView) editorialView.classList.add('hidden');
      if (labView) labView.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.initLabSimulators();
    } else {
      if (labView) labView.classList.add('hidden');
      if (editorialView) editorialView.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Inicialización de simuladores del capítulo III
  setupInitialSimulators() {
    // 1. Evaporación
    const evapSim = new EvaporationSimulator('evaporation-canvas');
    this.simulators.evaporation = evapSim;

    const evapPlayBtn = document.getElementById('evap-play-btn');
    const evapResetBtn = document.getElementById('evap-reset-btn');
    const evapWindBtn = document.getElementById('evap-wind-btn');
    const evapMolBtn = document.getElementById('evap-mol-btn');
    const evapTempInput = document.getElementById('evap-temp-slider');

    if (evapPlayBtn) {
      evapPlayBtn.addEventListener('click', () => {
        const playing = evapSim.togglePlay();
        evapPlayBtn.innerHTML = playing ? '❚❚ Pausar' : '▶ Iniciar';
      });
    }
    if (evapResetBtn) evapResetBtn.addEventListener('click', () => evapSim.reset());
    if (evapWindBtn) {
      evapWindBtn.addEventListener('click', () => {
        const wind = evapSim.toggleWind();
        evapWindBtn.classList.toggle('border-[#4DEEEA]', wind);
        evapWindBtn.classList.toggle('text-[#4DEEEA]', wind);
      });
    }
    if (evapMolBtn) {
      evapMolBtn.addEventListener('click', () => {
        const mol = evapSim.toggleMolecularView();
        evapMolBtn.classList.toggle('border-[#9B72CF]', mol);
        evapMolBtn.classList.toggle('text-[#9B72CF]', mol);
      });
    }
    if (evapTempInput) {
      evapTempInput.addEventListener('input', (e) => evapSim.setTemperature(e.target.value));
    }

    // 2. Órbitas
    const orbitSim = new OrbitSimulator('orbit-canvas');
    this.simulators.orbit = orbitSim;

    const orbitGravityBtn = document.getElementById('orbit-gravity-btn');
    const orbitVectorsBtn = document.getElementById('orbit-vectors-btn');
    const orbitResetBtn = document.getElementById('orbit-reset-btn');

    if (orbitGravityBtn) {
      orbitGravityBtn.addEventListener('click', () => {
        const active = orbitSim.toggleGravity();
        orbitGravityBtn.textContent = active ? 'Desactivar gravedad (Inercia pura)' : 'Restaurar gravedad central';
        orbitGravityBtn.classList.toggle('bg-[#FFD166]', !active);
        orbitGravityBtn.classList.toggle('text-[#07111F]', !active);
      });
    }

    if (orbitVectorsBtn) {
      orbitVectorsBtn.addEventListener('click', () => {
        orbitSim.toggleVectors();
      });
    }

    if (orbitResetBtn) {
      orbitResetBtn.addEventListener('click', () => orbitSim.setPreset('circular'));
    }

    document.querySelectorAll('[data-orbit-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.getAttribute('data-orbit-preset');
        orbitSim.setPreset(preset);
      });
    });
  }

  // Configuración de los 6 capítulos editoriales
  setupEditorialChapters() {
    // Capítulo 1: Nodos de Indagación
    const nodeDetails = document.getElementById('cap1-node-details');
    const nodes = CHAPTERS_DATA.chapter1.nodes;

    document.querySelectorAll('[data-node-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-node-id');
        const node = nodes.find((n) => n.id === id);
        if (node && nodeDetails) {
          nodeDetails.innerHTML = `
            <div class="border-b border-[#F2F5F7]/10 pb-4 mb-4">
              <span class="type-label text-[#4DEEEA] block mb-1">${node.code} · Acción Epistémica</span>
              <h3 class="font-display text-2xl font-bold text-[#F2F5F7]">${node.title}</h3>
            </div>
            <p class="type-body text-[#F2F5F7] mb-4">${node.desc}</p>
            <div class="scientific-explanation-box p-4 border-l-4 border-l-[#FFD166]">
              <span class="type-label text-[#FFD166] block mb-1">Pregunta Orientadora</span>
              <p class="font-display text-base text-[#F2F5F7] font-medium">${node.q}</p>
            </div>
          `;
        }
      });
    });

    // Capítulo 1: Ciclo de preguntas
    let progressionIdx = 0;
    const progressionList = CHAPTERS_DATA.chapter1.inquiryProgression;
    const progTextEl = document.getElementById('inquiry-progression-text');
    const progNextBtn = document.getElementById('inquiry-progression-btn');

    if (progNextBtn && progTextEl) {
      progNextBtn.addEventListener('click', () => {
        progressionIdx = (progressionIdx + 1) % progressionList.length;
        progTextEl.textContent = `“${progressionList[progressionIdx].text}”`;
        const stepEl = document.getElementById('inquiry-step-indicator');
        if (stepEl) stepEl.textContent = `NIVEL: 0${progressionIdx + 1} / 0${progressionList.length}`;
      });
    }

    // Capítulo 2: Reflexión pedagógica
    const toggleCarameloReflBtn = document.getElementById('toggle-caramelo-reflection-btn');
    const carameloBox = document.getElementById('caramelo-reflection-box');
    if (toggleCarameloReflBtn && carameloBox) {
      toggleCarameloReflBtn.addEventListener('click', () => {
        carameloBox.classList.toggle('hidden');
        toggleCarameloReflBtn.textContent = carameloBox.classList.contains('hidden')
          ? 'Explorar la reflexión pedagógica'
          : 'Ocultar reflexión pedagógica';
      });
    }

    // Capítulo 3: FAQs Acordeón
    document.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const content = btn.nextElementSibling;
        const arrow = btn.querySelector('.faq-arrow');
        if (content) {
          content.classList.toggle('hidden');
          if (arrow) arrow.classList.toggle('rotate-180');
        }
      });
    });

    // Capítulo 4: Visiones de la ciencia
    const visions = CHAPTERS_DATA.chapter4.visions;
    const visionDetails = document.getElementById('vision-details-panel');

    document.querySelectorAll('[data-vision-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vid = btn.getAttribute('data-vision-id');
        const v = visions.find((item) => item.id === vid);
        if (v && visionDetails) {
          visionDetails.innerHTML = `
            <div class="glass-card p-6 border-t-4" style="border-top-color: ${v.color}">
              <span class="type-label block mb-1" style="color: ${v.color}">${v.code} · ${v.keyword}</span>
              <h3 class="font-display text-2xl font-bold text-[#F2F5F7] mb-3">${v.name}</h3>
              <p class="type-body text-[#F2F5F7] mb-4">${v.def}</p>
              <div class="bg-[#07111F]/80 p-4 rounded-xl border-l-4 mb-4" style="border-left-color: ${v.color}">
                <span class="type-label text-[10px] text-[#94A3B8] block mb-1">Ejemplo Práctico</span>
                <p class="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">${v.ej}</p>
              </div>
              <div class="bg-[#FFD166]/10 p-4 rounded-xl border border-[#FFD166]/30 text-xs text-[#E2E8F0]">
                <strong class="text-[#FFD166] block mb-1">Matiz Epistemológico:</strong> ${v.matiz}
              </div>
            </div>
          `;
        }
      });
    });

    // Capítulo 6: Preguntas Abiertas
    const frontierQuestions = CHAPTERS_DATA.chapter6.frontierQuestions;
    const modal = document.getElementById('frontier-modal');
    const modalContent = document.getElementById('frontier-modal-content');
    const closeModalBtn = document.getElementById('close-frontier-modal-btn');

    document.querySelectorAll('[data-frontier-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const code = card.getAttribute('data-frontier-id');
        const q = frontierQuestions.find((item) => item.code === code);
        if (q && modal && modalContent) {
          modalContent.innerHTML = `
            <div class="flex items-center gap-2 mb-3">
              <span class="type-label px-2.5 py-0.5 rounded bg-[#07111F]" style="color: ${q.color}">${q.cat}</span>
              <span class="font-mono text-xs text-[#94A3B8]">EXPEDIENTE ${q.code}</span>
            </div>
            <h3 class="font-display text-2xl font-bold text-[#F2F5F7] mb-5 leading-tight">${q.q}</h3>
            <div class="space-y-4">
              <div class="scientific-explanation-box p-4">
                <span class="type-label text-[#4DEEEA] block mb-1">Lo que sabemos</span>
                <p class="text-sm text-[#E2E8F0] leading-relaxed">${q.known}</p>
              </div>
              <div class="bg-[#07111F]/80 border border-[#FFD166]/30 rounded-xl p-4">
                <span class="type-label text-[#FFD166] block mb-1">Lo que discutimos hoy</span>
                <p class="text-sm text-[#E2E8F0] leading-relaxed">${q.discuss}</p>
              </div>
              <div class="bg-[#102A43]/60 p-4 rounded-xl border-l-4 border-[#9B72CF]">
                <span class="type-label text-[#9B72CF] block mb-1">Pista de análisis</span>
                <p class="text-xs sm:text-sm text-[#CBD5E1] italic leading-relaxed">${q.hint}</p>
              </div>
              <div class="pt-3">
                <label class="type-label text-[#F2F5F7] block mb-2">Mi hipótesis personal de indagación</label>
                <textarea id="modal-hypothesis-input" class="w-full bg-[#07111F] border border-[#4DEEEA]/30 rounded-xl p-3 text-sm focus:outline-none focus:border-[#4DEEEA] resize-none text-[#F2F5F7]" rows="3" placeholder="Plantea tu explicación fundamentada..."></textarea>
                <button id="save-hypothesis-modal-btn" class="mt-3 bg-[#4DEEEA] text-[#07111F] font-display font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl hover:bg-[#3bc2be] transition-colors">
                  Guardar en mi Cuaderno
                </button>
              </div>
            </div>
          `;
          modal.classList.remove('hidden');

          const saveBtn = document.getElementById('save-hypothesis-modal-btn');
          if (saveBtn) {
            saveBtn.addEventListener('click', () => {
              const input = document.getElementById('modal-hypothesis-input');
              if (input && input.value.trim()) {
                this.notebook.saveNote(`[${q.cat}] ${q.q} — Mi hipótesis: ${input.value.trim()}`, 'Hipótesis');
                modal.classList.add('hidden');
                this.notebook.open();
              }
            });
          }
        }
      });
    });

    if (closeModalBtn && modal) {
      closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
    }
  }

  // Inicialización de la subpágina del Laboratorio
  setupLabView() {
    const gradeTabs = document.querySelectorAll('[data-grade-tab]');
    gradeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        gradeTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        this.selectedGradeFilter = tab.getAttribute('data-grade-tab');
        this.filterLabSimulators();
      });
    });

    // Botones de selección de simulador del laboratorio
    document.querySelectorAll('[data-select-lab-sim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const simId = btn.getAttribute('data-select-lab-sim');
        this.selectLabSimulator(simId);
      });
    });
  }

  filterLabSimulators() {
    const cards = document.querySelectorAll('[data-lab-sim-card]');
    let activeVisible = false;
    let firstVisibleId = null;

    cards.forEach((card) => {
      const grade = card.getAttribute('data-lab-grade') || '';
      const simId = card.getAttribute('data-select-lab-sim');
      const matches = this.selectedGradeFilter === 'all' || grade.includes(this.selectedGradeFilter);

      if (matches) {
        card.style.display = 'block';
        if (!firstVisibleId) firstVisibleId = simId;
        if (simId === this.activeLabSim) activeVisible = true;
      } else {
        card.style.display = 'none';
      }
    });

    if (!activeVisible && firstVisibleId) {
      this.selectLabSimulator(firstVisibleId);
    }
  }

  selectLabSimulator(simId) {
    this.activeLabSim = simId;
    document.querySelectorAll('.lab-sim-panel').forEach((panel) => {
      panel.classList.add('hidden');
    });

    const activePanel = document.getElementById(`lab-panel-${simId}`);
    if (activePanel) {
      activePanel.classList.remove('hidden');
    }

    // Actualizar botones de selector
    document.querySelectorAll('[data-select-lab-sim]').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-select-lab-sim') === simId;
      btn.classList.toggle('border-[#4DEEEA]', isCurrent);
      btn.classList.toggle('bg-[#102A43]', isCurrent);
    });

    this.initSpecificLabSimulator(simId);
  }

  initLabSimulators() {
    this.selectLabSimulator(this.activeLabSim);
  }

  initSpecificLabSimulator(simId) {
    if (simId === 'projectile' && !this.simulators.projectile) {
      const sim = new ProjectileSimulator('projectile-canvas');
      this.simulators.projectile = sim;

      const fireBtn = document.getElementById('proj-fire-btn');
      const clearBtn = document.getElementById('proj-clear-btn');
      const angleInput = document.getElementById('proj-angle-slider');
      const speedInput = document.getElementById('proj-speed-slider');
      const gravInput = document.getElementById('proj-grav-slider');
      const dragInput = document.getElementById('proj-drag-slider');

      if (fireBtn) fireBtn.addEventListener('click', () => sim.fire());
      if (clearBtn) clearBtn.addEventListener('click', () => sim.clear());
      if (angleInput) angleInput.addEventListener('input', (e) => sim.setAngle(e.target.value));
      if (speedInput) speedInput.addEventListener('input', (e) => sim.setSpeed(e.target.value));
      if (gravInput) gravInput.addEventListener('input', (e) => sim.setGravity(e.target.value));
      if (dragInput) dragInput.addEventListener('input', (e) => sim.setAirResistance(e.target.value));
    } else if (simId === 'gas-laws' && !this.simulators.gasLaws) {
      const sim = new GasLawsSimulator('gas-canvas');
      this.simulators.gasLaws = sim;

      const volInput = document.getElementById('gas-vol-slider');
      const tempInput = document.getElementById('gas-temp-slider');
      const countInput = document.getElementById('gas-count-slider');

      if (volInput) volInput.addEventListener('input', (e) => sim.setVolume(e.target.value));
      if (tempInput) tempInput.addEventListener('input', (e) => sim.setTemp(e.target.value));
      if (countInput) countInput.addEventListener('input', (e) => sim.setParticleCount(e.target.value));
    } else if (simId === 'energy-rollercoaster' && !this.simulators.energy) {
      const sim = new EnergySimulator('energy-canvas');
      this.simulators.energy = sim;

      const playBtn = document.getElementById('energy-play-btn');
      const resetBtn = document.getElementById('energy-reset-btn');
      const massInput = document.getElementById('energy-mass-slider');
      const frictInput = document.getElementById('energy-friction-slider');

      if (playBtn) {
        playBtn.addEventListener('click', () => {
          const playing = sim.togglePlay();
          playBtn.innerHTML = playing ? '❚❚ Pausar' : '▶ Reanudar';
        });
      }
      if (resetBtn) resetBtn.addEventListener('click', () => sim.reset());
      if (massInput) massInput.addEventListener('input', (e) => sim.setMass(e.target.value));
      if (frictInput) frictInput.addEventListener('input', (e) => sim.setFriction(e.target.value));
    } else if (simId === 'ph-scale' && !this.simulators.phScale) {
      const sim = new PhScaleSimulator('ph-canvas');
      this.simulators.phScale = sim;

      const subSelect = document.getElementById('ph-substance-select');
      const volInput = document.getElementById('ph-vol-slider');
      const dropsInput = document.getElementById('ph-drops-slider');

      if (subSelect) subSelect.addEventListener('change', (e) => sim.selectSubstance(e.target.value));
      if (volInput) volInput.addEventListener('input', (e) => sim.setVolume(e.target.value));
      if (dropsInput) dropsInput.addEventListener('input', (e) => sim.addNeutralizer(e.target.value));
    } else if (simId === 'snell-optics' && !this.simulators.snell) {
      const sim = new SnellOpticsSimulator('snell-canvas');
      this.simulators.snell = sim;

      const angleInput = document.getElementById('snell-angle-slider');
      const m1Select = document.getElementById('snell-m1-select');
      const m2Select = document.getElementById('snell-m2-select');

      if (angleInput) angleInput.addEventListener('input', (e) => sim.setAngle(e.target.value));
      if (m1Select) m1Select.addEventListener('change', (e) => sim.setMedium1(e.target.value));
      if (m2Select) m2Select.addEventListener('change', (e) => sim.setMedium2(e.target.value));
    }
  }
}

// Inicializar la aplicación cuando el DOM esté listo o inmediatamente si ya cargó
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const app = new AppController();
    app.init();
  });
} else {
  const app = new AppController();
  app.init();
}
