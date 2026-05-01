import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import "@/styles/Coworking.css"; 
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AuthProvider } from '@/context/AuthContext';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Nexus - Biblioteca & Coworking",
  description: "Tu espacio de lectura y trabajo colaborativo",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es" // Cambiado a español
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* 1. Envolvemos todo con el AuthProvider para que el login funcione en cualquier página */}
        <AuthProvider>
          
          {/* 2. El Header aparecerá arriba en todas las rutas */}
          <Header />

          {/* 3. El tag <main> con flex-grow asegura que el Footer se quede abajo si hay poco contenido */}
          <main className="flex-grow">
            {children}
          </main>

          {/* 4. El Footer aparecerá abajo en todas las rutas */}
          <Footer />

        </AuthProvider>
      </body>
    </html>
  );
}