'use client'

import React, { useState } from 'react'; // CORRECCIÓN: Faltaba useState
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // CORRECCIÓN: De react-router-dom a next/navigation
import { useAuth } from '@/context/AuthContext'; // Usamos alias @

const Header = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { user, logout } = useAuth();
  const router = useRouter(); // CORRECCIÓN: Usamos router en lugar de navigate

  const handleAuthClick = () => {
    if (user) {
      logout();
      router.push('/'); // CORRECCIÓN: push en lugar de navigate
    } else {
      router.push('/login');
    }
    setMenuAbierto(false);
  };

  return (
    <header className="header-container">
      <div className="header-main">
        {/* Usamos router.push para el logo */}
        <h1 className="logo" onClick={() => router.push('/')} style={{ cursor: 'pointer' }}>NEXUS</h1>
        
        <button className="hamburger" onClick={() => setMenuAbierto(!menuAbierto)}>
          {menuAbierto ? '✕' : '☰'}
        </button>
      </div>

      <nav className={`nav-menu ${menuAbierto ? 'active' : ''}`}>
        <ul>
          <li><Link href="/" onClick={() => setMenuAbierto(false)}>INICIO</Link></li>
          <li><Link href="/catalogo" onClick={() => setMenuAbierto(false)}>CATÁLOGO</Link></li>
          <li><Link href="/coworking" onClick={() => setMenuAbierto(false)}>COWORKING</Link></li>
          <li><Link href="/mis-libros" onClick={() => setMenuAbierto(false)}>MIS LIBROS</Link></li>
          <li>
            <button className="login-btn" onClick={handleAuthClick}>
              {user ? 'Salir' : 'Entrar'}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;