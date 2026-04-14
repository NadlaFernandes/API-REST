import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export function Fila() {
  const [itens, setItens] = useState<string[]>([]);
  const [valor, setValor] = useState('');

  // RF06: Função para garantir que a interface reflita o estado atual da API [cite: 58, 83]
  const atualizar = async () => {
    try {
      const data = await apiService.getFila(); 
      setItens(data);
    } catch (error) {
      alert("Erro ao conectar com a API"); 
    }
  };

  useEffect(() => { atualizar(); }, []);

  const handleEnqueue = async () => {
    if (!valor) return; 
    await apiService.enqueueFila(valor); 
    setValor('');
    atualizar();
  };

  const handleDequeue = async () => {
    if (itens.length === 0) {
      alert("A fila está vazia!"); 
      return;
    }
    await apiService.dequeueFila(); 
    atualizar();
  };

  return (
    <div className="container">
      <h2>Página da Fila</h2> 
      
      <div className="controls" style={{ marginBottom: '20px' }}>
        <input 
          value={valor} 
          onChange={e => setValor(e.target.value)} 
          placeholder="Adicionar à fila..." 
        />
        <button onClick={handleEnqueue}>Enfileirar (Enqueue)</button> 
        <button onClick={handleDequeue}>Desenfileirar (Dequeue)</button> 
        <button onClick={async () => { await apiService.clearFila(); atualizar(); }}>
          Limpar Fila
        </button> 
      </div>

      <h3>Itens na Fila (Frente → Fim):</h3>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {itens.length > 0 ? (
          itens.map((it, i) => (
            <div key={i} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}>
              {it}
            </div>
          ))
        ) : (
          <p>Fila vazia.</p> 
        )}
      </div>
    </div>
  );
}