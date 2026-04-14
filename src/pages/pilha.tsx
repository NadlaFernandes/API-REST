import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export function Pilha() {
  const [itens, setItens] = useState<string[]>([]);
  const [novoItem, setNovoItem] = useState('');

  const carregarPilha = async () => {
    const data = await apiService.getPilha(); // RF03: Listar itens
    setItens(data);
  };

  const handlePush = async () => {
    if (!novoItem) return;
    await apiService.pushPilha(novoItem); // RF03: Adicionar
    setNovoItem('');
    carregarPilha(); // RF06: Atualização Dinâmica
  };

  const handlePop = async () => {
    await apiService.popPilha(); // RF03: Remover do topo
    carregarPilha();
  };

  const handleClear = async () => {
    await apiService.clearPilha(); // RF03: Limpar
    carregarPilha();
  };

  useEffect(() => { carregarPilha(); }, []);

  return (
    <div>
      <h1>Estrutura: Pilha</h1>
      <input value={novoItem} onChange={(e) => setNovoItem(e.target.value)} placeholder="Novo item..." />
      <button onClick={handlePush}>Empilhar (Push)</button>
      <button onClick={handlePop}>Desempilhar (Pop)</button>
      <button onClick={handleClear}>Limpar Pilha</button>

      <ul>
        {itens.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>
  );
}