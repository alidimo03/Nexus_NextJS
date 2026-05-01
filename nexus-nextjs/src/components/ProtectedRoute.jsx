'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Si no hay usuario, lo mandamos al login
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  // Mientras redirige o comprueba, podemos mostrar un cargando
  if (!user) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <p>Cargando perfil...</p>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;