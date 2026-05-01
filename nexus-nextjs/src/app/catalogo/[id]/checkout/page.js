'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useFetch } from '@/hooks/useFetch';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function CheckoutPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params; // Obtenemos el ID del libro de la URL

  const { data: libro, loading } = useFetch(`https://mock.apidog.com/m1/1143662-1136076-default/books/id?id=${id}`);
  
  const [metodoPago, setMetodoPago] = useState('tarjeta');

  const finalizarCompra = (e) => {
    e.preventDefault();
    
    // 1. Obtener lo que ya hay en "Mis Libros"
    const misLibros = JSON.parse(localStorage.getItem('mis-libros')) || [];
    
    // 2. Añadir el nuevo libro
    const nuevaLista = [...misLibros, libro];
    
    // 3. Guardar y redirigir
    localStorage.setItem('mis-libros', JSON.stringify(nuevaLista));
    alert('¡Compra realizada con éxito!');
    router.push('/mis-libros');
  };

  if (loading) return <p>Cargando datos del pedido...</p>;
  if (!libro) return <p>No se encontró el libro para comprar.</p>;

  return (
    <ProtectedRoute>
      <main style={{ padding: '40px', maxWidth: '600px', margin: 'auto' }}>
        <div className="info">
          <h1>Finalizar Pedido</h1>
          <p className="info_cursiva">Estás comprando: <strong>{libro.title}</strong></p>
        </div>

        <form onSubmit={finalizarCompra} style={styles.form}>
          <div style={styles.resumen}>
            <p>Total a pagar: <span style={{ color: '#D97B59', fontWeight: 'bold' }}>{libro.price}€</span></p>
          </div>

          <label>Método de Pago:</label>
          <select 
            value={metodoPago} 
            onChange={(e) => setMetodoPago(e.target.value)}
            style={styles.input}
          >
            <option value="tarjeta">Tarjeta de Crédito</option>
            <option value="paypal">PayPal</option>
            <option value="transferencia">Transferencia Bancaria</option>
          </select>

          <button type="submit" style={styles.btnPagar}>
            Pagar Ahora
          </button>
        </form>
      </main>
    </ProtectedRoute>
  );
}

const styles = {
  form: {
    marginTop: '30px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    padding: '20px',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px'
  },
  input: {
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ccc'
  },
  btnPagar: {
    backgroundColor: '#D97B59',
    color: 'white',
    padding: '15px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1rem'
  },
  resumen: {
    fontSize: '1.2rem',
    borderBottom: '1px solid #ddd',
    paddingBottom: '10px',
    marginBottom: '10px'
  }
};