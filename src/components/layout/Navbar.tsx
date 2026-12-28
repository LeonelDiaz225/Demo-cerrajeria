import React, { useState } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { Phone, MessageCircle, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`;

  return (
    <header className="sticky top-0 z-50 bg-primary text-white shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-primary font-bold text-xl shadow" aria-hidden="true">
              🔑
            </div>
            <div>
              <a href="#" className="font-bold text-lg sm:text-xl tracking-tight leading-none block hover:text-amber-400 transition" aria-label="Inicio">
                {siteConfig.businessName}
              </a>
              <span className="text-xs text-amber-400 font-medium flex items-center gap-1.5 mt-1" aria-label="Disponibilidad 24 horas">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true"></span>
                Urgencias 24 Horas
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium" aria-label="Navegación principal">
            <a href="#servicios" className="hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded px-1 py-0.5 transition">Servicios</a>
            <a href="#beneficios" className="hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded px-1 py-0.5 transition">Por qué elegirnos</a>
            <a href="#contacto" className="hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded px-1 py-0.5 transition">Contacto y Zonas</a>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium border border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 transition"
              aria-label={`Llamar al teléfono ${siteConfig.phoneDisplay}`}
            >
              <Phone className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-accent hover:bg-amber-600 text-primary font-bold px-4 py-2.5 rounded-xl text-sm shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition"
              aria-label="Abrir chat de WhatsApp para urgencias"
            >
              <MessageCircle className="w-4 h-4 fill-primary" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 md:hidden">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-primary p-2.5 rounded-xl font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="WhatsApp Urgencias"
            >
              <MessageCircle className="w-5 h-5 fill-primary" aria-hidden="true" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
              aria-expanded={isOpen}
              aria-label="Abrir menú de navegación"
            >
              {isOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 pt-4 pb-6 space-y-4">
          <a
            href="#servicios"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-200 hover:text-amber-400 py-1.5"
          >
            Servicios
          </a>
          <a
            href="#beneficios"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-200 hover:text-amber-400 py-1.5"
          >
            Por qué elegirnos
          </a>
          <a
            href="#contacto"
            onClick={() => setIsOpen(false)}
            className="block text-base font-medium text-slate-200 hover:text-amber-400 py-1.5"
          >
            Contacto y Zonas
          </a>
          <div className="pt-3 border-t border-slate-800 flex flex-col gap-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center justify-center gap-2 bg-slate-800 text-white py-3.5 rounded-xl font-medium border border-slate-700"
              aria-label={`Llamar al teléfono ${siteConfig.phoneDisplay}`}
            >
              <Phone className="w-5 h-5 text-amber-400" aria-hidden="true" />
              <span>Llamar: {siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-accent text-primary py-3.5 rounded-xl font-bold shadow"
              aria-label="Abrir chat de WhatsApp para urgencias"
            >
              <MessageCircle className="w-5 h-5 fill-primary" aria-hidden="true" />
              <span>Enviar WhatsApp de Urgencia</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
