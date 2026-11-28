// Gestor del Cuaderno del Explorador (Persistencia Local y Exportación)

export class NotebookManager {
  constructor() {
    this.storageKey = 'universo_preguntas_notas';
    this.notes = this.loadNotes();
    this.isOpen = false;
  }

  loadNotes() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch (e) {
      console.error('Error al cargar notas:', e);
      return [];
    }
  }

  saveNote(text, tag = 'Reflexión') {
    if (!text || !text.trim()) return;
    const newNote = {
      id: Date.now(),
      text: text.trim(),
      tag,
      date: new Date().toLocaleDateString('es-CO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    this.notes.unshift(newNote);
    this.persist();
    this.renderNotesList();
    this.updateBadge();
  }

  deleteNote(id) {
    this.notes = this.notes.filter((n) => n.id !== id);
    this.persist();
    this.renderNotesList();
    this.updateBadge();
  }

  persist() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.notes));
    } catch (e) {
      console.warn('No se pudo persistir en localStorage:', e);
    }
  }

  exportNotes() {
    if (this.notes.length === 0) {
      alert('Tu cuaderno aún no tiene anotaciones para exportar.');
      return;
    }
    const lines = [
      'CUADERNO DEL EXPLORADOR · EL UNIVERSO DE LAS PREGUNTAS',
      'Propuesta Didáctica de Ciencias Naturales (Grados 9, 10 y 11)',
      '==============================================================',
      '',
      ...this.notes.map((n, idx) => `[Registro ${idx + 1}] (${n.date} · Categoría: ${n.tag})\n${n.text}\n--------------------------------------------------------------`)
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cuaderno-de-campo-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  open() {
    this.isOpen = true;
    const panel = document.getElementById('notebook-drawer');
    if (panel) {
      panel.classList.remove('translate-x-full');
      panel.classList.add('translate-x-0');
    }
    this.renderNotesList();
  }

  close() {
    this.isOpen = false;
    const panel = document.getElementById('notebook-drawer');
    if (panel) {
      panel.classList.remove('translate-x-0');
      panel.classList.add('translate-x-full');
    }
  }

  updateBadge() {
    const badge = document.getElementById('notebook-badge-count');
    if (badge) {
      badge.textContent = this.notes.length;
      badge.style.display = this.notes.length > 0 ? 'inline-block' : 'none';
    }
  }

  renderNotesList() {
    const container = document.getElementById('notebook-notes-container');
    if (!container) return;

    if (this.notes.length === 0) {
      container.innerHTML = `
        <div class="text-center py-10 px-4 rounded-xl border border-dashed border-[#F2F5F7]/15 bg-[#07111F]/40">
          <p class="text-sm text-[#CBD5E1] font-medium mb-1">Tu bitácora no tiene registros aún</p>
          <p class="text-xs text-[#94A3B8] leading-relaxed">Guarda preguntas, hipótesis de clase o resultados de los simuladores durante tu recorrido.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.notes
      .map(
        (n) => `
        <div class="bg-[#07111F]/80 p-4 rounded-xl border border-[#9B72CF]/35 relative group transition-all hover:border-[#4DEEEA]/50">
          <div class="flex items-center justify-between mb-2">
            <span class="type-label text-[10px] text-[#9B72CF] bg-[#9B72CF]/15 px-2 py-0.5 rounded font-mono">${n.tag}</span>
            <span class="font-mono text-[11px] text-[#94A3B8]">${n.date}</span>
          </div>
          <p class="text-sm text-[#F2F5F7] leading-relaxed pr-6">${n.text}</p>
          <button onclick="window.notebookManager.deleteNote(${n.id})" class="absolute top-3 right-3 text-[#94A3B8] hover:text-red-400 p-1 transition-colors" title="Eliminar registro">
            ✕
          </button>
        </div>
      `
      )
      .join('');
  }
}
