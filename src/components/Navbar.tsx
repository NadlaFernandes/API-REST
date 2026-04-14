import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Adicionamos useLocation
import { apiService } from '../services/api';

// Interface ajustada: emUso agora será uma string para mostrar o nome
interface Stats {
  total: number;
}

export function Navbar() {
  const [stats, setStats] = useState<Stats>({ total: 0 });
  const location = useLocation(); // Hook para saber a rota atual

  // Função para definir o texto do "Em Uso" baseado na URL
  const getEmUso = () => {
    const path = location.pathname.toLowerCase();
    if (path.includes('pilha')) return "Pilha";
    if (path.includes('fila')) return "Fila";
    if (path.includes('lista')) return "Lista";
    return "Nenhum";
  };

  const fetchStats = async () => {
    try {
      const data = await apiService.getStats();
      // O backend envia { total, resumo }, pegamos apenas o total
      setStats({ total: data.total });
    } catch (error) {
      console.error("Erro ao carregar estatísticas:", error);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <strong>Fatec Jacareí</strong>
      </div>

      <div style={styles.links}>
        <Link to="/pilha" style={styles.link}>Pilha</Link> 
        <Link to="/fila" style={styles.link}>Fila</Link> 
        <Link to="/lista" style={styles.link}>Lista</Link> 
      </div>

      <div style={styles.stats}>
        <span>Estruturas Criadas: <strong>{stats.total}</strong></span> 
        <span style={{ marginLeft: '15px' }}>
          {/* Agora exibimos o nome da estrutura ativa */}
          Em Uso: <strong>{getEmUso()}</strong> 
        </span>
      </div>
    </nav>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  nav: {
    position: 'fixed', 
    top: 0,
    left: 0,
    width: '100%',
    height: '60px',
    backgroundColor: '#2c3e50',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 20px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    zIndex: 1000
  },
  links: {
    display: 'flex',
    gap: '20px'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold'
  },
  stats: {
    fontSize: '0.9rem',
    backgroundColor: '#34495e',
    padding: '5px 15px',
    borderRadius: '4px'
  },
  logo: {
    fontSize: '1.2rem'
  }
};