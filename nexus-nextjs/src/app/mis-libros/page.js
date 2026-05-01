'use client'; 

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute'; 

export default function MisLibrosPage() {
  const [compras, setCompras] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const guardados = JSON.parse(localStorage.getItem('mis-libros')) || [];
    setCompras(guardados);
  }, []);

  return (
    <ProtectedRoute>
      <main style={{ padding: '40px', minHeight: '70vh' }}>
        <div className="info">
          <h1>Mi Biblioteca</h1>
          <p className="info_cursiva">Aquí aparecen los libros que has adquirido.</p>
        </div>

        <section className="catalogo-container libros-grid" style={styles.gridContainer}>
          {compras.length === 0 ? (
            <div style={{ textAlign: 'center', width: '100%', marginTop: '50px' }}>
              <p>Aún no has comprado ningún libro.</p>
              <button 
                onClick={() => router.push('/catalogo')}
                style={styles.emptyBtn}
              >
                Ir al catálogo
              </button>
            </div>
          ) : (
            compras.map((libro, index) => (
              <article key={index} className="libro-card">
                {/* CORRECCIÓN DE IMAGEN AQUÍ */}
                <img 
                  src={libro.imagen?.startsWith('http') ? libro.imagen : `/img/${libro.imagen}`} 
                  alt={libro.title} 
                  style={{ width: '100%', borderRadius: '8px', height: '280px', objectFit: 'cover' }}
                  onError={(e) => e.target.src = 'https://via.placeholder.com/150x200?text=Sin+Portada'}
                />
                <h3>{libro.title}</h3>
                <p className="info_cursiva">{libro.author}</p>
                <p><span style={{ color: 'green', fontWeight: 'bold' }}>✓ Adquirido</span></p>
              </article>
            ))
          )}
        </section>
      </main>
    </ProtectedRoute>
  );
}

const styles = {
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '20px'
  },
  emptyBtn: { 
    marginTop: '20px', 
    padding: '10px 20px', 
    cursor: 'pointer', 
    backgroundColor: '#D97B59', 
    color: 'white', 
    border: 'none', 
    borderRadius: '5px',
    fontWeight: 'bold'
  }
};