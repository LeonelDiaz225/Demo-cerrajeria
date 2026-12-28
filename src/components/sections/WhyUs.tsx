import React from 'react';
import { siteConfig } from '../../data/siteConfig';
import { Clock, ShieldCheck, Award, CheckCircle } from 'lucide-react';

const featureIconMap: Record<string, React.ElementType> = {
  Clock,
  ShieldCheck,
  Award
};

export const WhyUs: React.FC = () => {
  return (
    <section id="beneficios" className="py-20 bg-primary border-t border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
              Confianza y Experiencia
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              ¿Por qué confiar en nuestra cerrajería?
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              Sabemos lo estresante que es quedarse fuera de casa o tener un problema de seguridad imprevisto. Por eso garantizamos un servicio transparente, rápido y matriculado.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                <span>Personal idóneo con identificación profesional.</span>
              </div>
              <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                <span>Factura A y B para comercios y consorcios.</span>
              </div>
              <div className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
                <span>Medios de pago electrónicos y efectivo.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {siteConfig.features.map((feature, idx) => {
              const IconComponent = featureIconMap[feature.icon] || ShieldCheck;

              return (
                <div 
                  key={idx}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl hover:border-amber-500/40 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-5">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              );
            })}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-center">
              <span className="text-3xl sm:text-4xl font-black text-amber-400 mb-1">+15 Años</span>
              <h3 className="text-lg font-bold text-white mb-1">De trayectoria en la zona</h3>
              <p className="text-slate-400 text-xs">Miles de clientes satisfechos respaldan nuestro trabajo diario.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
