'use client'; 

import { useState } from 'react';
import { useFetch } from '@/hooks/useFetch'; 
import FiltrosLaterales from '@/components/FiltrosLaterales'; 
import { useRouter } from 'next/navigation'; 
import ProtectedRoute from '@/components/ProtectedRoute';

export default function CatalogoPage() {
  const router = useRouter(); 
  
  const { data: libros, loading: loadLibros } = useFetch('https://mock.apidog.com/m1/1143662-1136076-default/books');
  const { data: categorias, loading: loadCats } = useFetch('https://mock.apidog.com/m1/1143662-1136076-default/books/category');
  
  const [filtro, setFiltro] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [filtrosVisibles, setFiltrosVisibles] = useState(false);

  if (loadLibros || loadCats) {
    return <div className="info"><p>Cargando catálogo...</p></div>;
  }

  const librosFiltrados = libros?.filter(libro => {
    const coincideCategoria = filtro === 'Todos' || libro.category === filtro;
    const textoBusqueda = busqueda.toLowerCase();
    const coincideBusqueda = 
      libro.title?.toLowerCase().includes(textoBusqueda) || 
      libro.author?.toLowerCase().includes(textoBusqueda) ||
      libro.year?.toString().includes(textoBusqueda);
    
    return coincideCategoria && coincideBusqueda;
  });

  return (
    <ProtectedRoute>
      <main className="catalogo-main">
        <div className="info">
          <h1>Catálogo de Libros y Revistas</h1>
          <p className="info_cursiva">Explora nuestra selección por categorías y utiliza los filtros para encontrar lo que buscas.</p>
        </div>

        <button 
          className="btn-toggle-filtros" 
          onClick={() => setFiltrosVisibles(!filtrosVisibles)}
        >
          {filtrosVisibles ? '✕ Ocultar Filtros' : '☰ Mostrar Filtros'}
        </button>

        <div className="catalogo-layout" style={styles.mainLayout}>
          <aside className={`filtros-sidebar ${filtrosVisibles ? 'active' : ''}`}>
            <FiltrosLaterales 
              categorias={categorias}
              filtroActual={filtro}
              setFiltro={setFiltro}
              busqueda={busqueda}
              setBusqueda={setBusqueda}
            />
          </aside>

          <section className="catalogo-container libros-grid" style={styles.gridContainer}>
            {librosFiltrados && librosFiltrados.length > 0 ? (
              librosFiltrados.map(libro => (
                <article 
                  key={libro.id} 
                  className="libro-card" 
                  onClick={() => router.push(`/catalogo/${libro.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* CORRECCIÓN DE IMAGEN AQUÍ */}
                  <img 
                    src={libro.imagen?.startsWith('http') ? libro.imagen : `/img/${libro.imagen}`} 
                    alt={libro.title} 
                    style={{ width: '100%', borderRadius: '8px', height: '280px', objectFit: 'cover' }}
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/150x200?text=Sin+Portada';
                    }} 
                  />
                  <h3>{libro.title}</h3>
                  <p className="info_cursiva">{libro.author} ({libro.year})</p>
                  <p><strong>{libro.price}€</strong></p>
                  <button className="buyBtn-card">Ver detalle</button>
                </article>
              ))
            ) : (
              <div style={{ textAlign: 'center', width: '100%', padding: '50px' }}>
                <p>No se han encontrado libros que coincidan con tu búsqueda.</p>
              </div>
            )}
          </section>
        </div>
      </main>
    </ProtectedRoute>
  );
}

const styles = {
  mainLayout: {
    display: 'flex',
    flexDirection: 'row', 
    gap: '30px',
    padding: '0 40px',
    marginTop: '20px',
    alignItems: 'flex-start'
  },
  gridContainer: {
    flex: 1, 
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '20px'
  }
};