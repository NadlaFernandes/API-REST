import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export function Lista() {
  const [itens, setItens] = useState<string[]>([]);
  const [valor, setValor] = useState('');
  const [index, setIndex] = useState<number>(0);

  const atualizar = async () => {
    const data = await apiService.getLista();
    setItens(data);
  };

  useEffect(() => { atualizar(); }, []);

  return (
    <div className="container">
      <h2>Página da Lista</h2> 
      <div className="controls">
        <input value={valor} onChange={e => setValor(e.target.value)} placeholder="Novo item..." />
        <button onClick={async () => { await apiService.addLista(valor); setValor(''); atualizar(); }}>Adicionar</button> 
        <button onClick={async () => { await apiService.removeLastLista(); atualizar(); }}>Remover Último</button> 
        <button onClick={async () => { await apiService.clearLista(); atualizar(); }}>Limpar Tudo</button> 
      </div>

      <div className="index-controls" style={{ marginTop: '20px' }}>
        <input type="number" value={index} onChange={e => setIndex(Number(e.target.value))} />
        <button onClick={async () => { await apiService.removeAtLista(index); atualizar(); }}>Remover por Índice</button> 
      </div>

      <h3>Itens na Lista:</h3>
      <ul>
        {itens.map((it, i) => <li key={i}>[{i}] {it}</li>)} 
      </ul>
    </div>
  );
}