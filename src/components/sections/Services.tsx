import React from 'react';
import { siteConfig } from '../../data/siteConfig';
import { 
  KeyRound, 
  Car, 
  Lock, 
  FileKey, 
  Shield, 
  Clock, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  MessageCircle 
} from 'lucide-react';

// Mapeo dinámico de iconos de Lucide
const iconMap: Record<string, React.ElementType> = {
  KeyRound,
  Car,
  Lock,
  FileKey,
  Shield,
  Clock,
  ShieldCheck,
  Award
};

export const Services: React.FC = () => {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`;

  return (
    <section id="servicios" className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
            Soluciones de cerrajería profesionales y rápidas
          </h2>
          <p className="text-slate-400 mt-3 text-lg">
            Atendemos urgencias domiciliarias, del automotor y comerciales con herramientas de última generación para no dañar tus aberturas.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.services.map((service) => {
            const IconComponent = iconMap[service.iconName] || KeyRound;
            
            return (
              <div 
                key={service.id}
                className="bg-slate-950/60 border border-slate-800 rounded-2xl p-6 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-colors">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    {service.urgentAvailable && (
                      <span className="text-xs font-bold uppercase tracking-wider bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-full">
                        24 hs Urgencias
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Asistencia inmediata</span>
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <span>Consultar</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            );
          })}

          {/* Call to action card inside grid */}
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-primary flex flex-col justify-between shadow-xl">
            <div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 fill-primary" />
              </div>
              <h3 className="text-xl font-extrabold mb-2">¿Necesitás otro trabajo especial?</h3>
              <p className="text-primary/90 text-sm mb-6 font-medium">
                Realizamos igualaciones de cilindros, amaestramientos y reparaciones complejas a pedido.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-slate-900 text-white font-bold py-3 px-4 rounded-xl text-center text-sm shadow transition block"
            >
              Escribinos por WhatsApp
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
