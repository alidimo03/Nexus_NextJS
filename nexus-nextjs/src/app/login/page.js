'use client'; // OBLIGATORIO: Usas useState, useContext y el evento onSubmit

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext'; // Alias @ para ir directo a src/context
import { useRouter } from 'next/navigation'; // CAMBIO: De react-router-dom a next/navigation

const Login = () => {
  const [nombre, setNombre] = useState('');
  const { login } = useAuth();
  const router = useRouter(); // CAMBIO: navigate ahora es router

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ name: nombre }); 
    
    // CAMBIO: router.push en lugar de navigate
    router.push('/catalogo');  
  };

  return (
    <div style={styles.container}>
      <h2>Iniciar Sesión en Nexus</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input 
          type="text" 
          placeholder="Tu nombre" 
          value={nombre} 
          onChange={(e) => setNombre(e.target.value)} 
          required 
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Entrar</button>
      </form>
    </div>
  );
};

// Te añado unos estilos básicos rápidos para que no se vea pegado arriba
const styles = {
  container: { 
    textAlign: 'center', 
    marginTop: '100px',
    padding: '20px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
    marginTop: '20px'
  },
  input: {
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    width: '250px'
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#D97B59',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  }
};

export default Login;