const API_URL = import.meta.env.VITE_API_URL;

export const apiService = {
  // RF02: Estatísticas para o Navbar
  async getStats() {
    const res = await fetch(`${API_URL}/stats`);
    if (!res.ok) throw new Error("Erro ao buscar estatísticas");
    return res.json();
  },

  // RF03: Pilha (Rota: /pilha - minúsculo)
  async getPilha() {
    const res = await fetch(`${API_URL}/pilha`);
    if (!res.ok) return []; // Retorna array vazio se der erro para não travar o map()
    return res.json();
  },
  async pushPilha(item: string) {
    return fetch(`${API_URL}/pilha`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ item })
    });
  },
  async popPilha() {
    return fetch(`${API_URL}/pilha`, { method: 'DELETE' });
  },
  async clearPilha() {
    return fetch(`${API_URL}/pilha/clear`, { method: 'POST' });
  },

  // RF04: Fila (Rota: /Fila - Maiúsculo)
  async getFila() {
    const res = await fetch(`${API_URL}/Fila`);
    if (!res.ok) return [];
    return res.json();
  },
  async enqueueFila(item: string) {
    return fetch(`${API_URL}/Fila`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ item })
    });
  },
  async dequeueFila() {
    return fetch(`${API_URL}/Fila`, { method: 'DELETE' });
  },
  async clearFila() {
    return fetch(`${API_URL}/Fila/clear`, { method: 'POST' });
  },

  // RF05: Lista (Rota: /Lista - Maiúsculo)
  async getLista() {
    const res = await fetch(`${API_URL}/Lista`);
    if (!res.ok) return [];
    return res.json();
  },
  async addLista(item: string) {
    return fetch(`${API_URL}/Lista`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ item })
    });
  },
  async removeLastLista() {
    return fetch(`${API_URL}/Lista/last`, { method: 'DELETE' });
  },
  async removeAtLista(index: number) {
    return fetch(`${API_URL}/Lista/${index}`, { method: 'DELETE' });
  },
  async clearLista() {
    return fetch(`${API_URL}/Lista/clear`, { method: 'POST' });
  }
};