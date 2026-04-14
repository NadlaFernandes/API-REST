import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

let pilha: string[] = [];
let fila: string[] = [];
let lista: string[] = [];

// --- ESTATÍSTICAS (Ajustado para o seu Navbar) ---
app.get('/stats', (req, res) => {
    // Cálculo do total geral
    const totalGeral = pilha.length + fila.length + lista.length;
    
    res.json({
        total: totalGeral,
        emUso: totalGeral // Aqui você pode enviar o total ou a lógica que preferir
    });
});

// --- PILHA ---
app.get('/pilha', (req, res) => res.json(pilha));
app.post('/pilha', (req, res) => {
    const { item } = req.body;
    if (item) pilha.push(item);
    res.status(201).json(pilha);
});
app.delete('/pilha', (req, res) => {
    pilha.pop();
    res.json(pilha);
});
// ROTA FALTANTE PARA LIMPAR:
app.post('/pilha/clear', (req, res) => {
    pilha = [];
    res.json(pilha);
});

// --- FILA ---
app.get('/Fila', (req, res) => res.json(fila));
app.post('/Fila', (req, res) => {
    const { item } = req.body;
    if (item) fila.push(item);
    res.status(201).json(fila);
});
app.delete('/Fila', (req, res) => {
    fila.shift();
    res.json(fila);
});
// ROTA FALTANTE PARA LIMPAR:
app.post('/Fila/clear', (req, res) => {
    fila = [];
    res.json(fila);
});

// --- LISTA ---
app.get('/Lista', (req, res) => res.json(lista));
app.post('/Lista', (req, res) => {
    const { item } = req.body;
    if (item) lista.push(item);
    res.status(201).json(lista);
});
app.delete('/Lista/last', (req, res) => { // Para o removeLastLista
    lista.pop();
    res.json(lista);
});
app.delete('/Lista/:index', (req, res) => {
    const { index } = req.params;
    lista.splice(Number(index), 1);
    res.json(lista);
});
// ROTA FALTANTE PARA LIMPAR:
app.post('/Lista/clear', (req, res) => {
    lista = [];
    res.json(lista);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));