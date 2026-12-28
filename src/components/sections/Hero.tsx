import React from "react";
import { siteConfig } from "../../data/siteConfig";
import { Phone, MessageCircle, Clock, ShieldCheck, MapPin } from "lucide-react";

export const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`;

  return (
    <section className="relative bg-primary text-white overflow-hidden py-16 lg:py-24">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Content Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-amber-400 text-xs sm:text-sm font-semibold uppercase tracking-wider">
              <Clock className="w-4 h-4" />
              <span>Disponible 24 hs - Urgencias Inmediatas</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Cerrajero de Urgencia{" "}
              <span className="text-amber-400">en el acto</span>
            </h1>

            {/* Tagline */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0">
              {siteConfig.tagline} Aperturas residenciales, del automotor y
              comercios sin romper. Técnicos matriculados.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-accent hover:bg-amber-600 text-primary font-bold px-8 py-4 rounded-xl text-base shadow-lg hover:shadow-amber-500/20 transition transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-6 h-6 fill-primary" />
                <span>Pedir Urgencia por WhatsApp</span>
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold px-8 py-4 rounded-xl text-base border border-slate-700 transition"
              >
                <Phone className="w-5 h-5 text-amber-400" />
                <span>Llamar Ahora</span>
              </a>
            </div>

            {/* Trust Points */}
            <div className="pt-8 border-t border-slate-800 grid grid-cols-3 gap-4 text-left">
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 bg-slate-800 rounded-lg text-amber-400 shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white">
                    +20 min
                  </h3>
                  <p className="text-xs text-slate-400">Tiempo récord</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 bg-slate-800 rounded-lg text-amber-400 shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white">
                    Garantía
                  </h3>
                  <p className="text-xs text-slate-400">Escrita</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 bg-slate-800 rounded-lg text-amber-400 shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white">
                    Zona de la costa
                  </h3>
                  <p className="text-xs text-slate-400">
                    Y Santa Fe Capital en general
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Card / Summary Column */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
              <div className="absolute -top-3 -right-3 bg-accent text-primary text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                Respuesta 24 hs
              </div>

              <h2 className="text-xl font-bold text-white mb-4">
                ¿Te quedaste fuera o perdiste las llaves?
              </h2>

              <ul className="space-y-4 mb-6 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    ✓
                  </div>
                  <span>
                    Apertura de puertas blindadas y comunes sin daños.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    ✓
                  </div>
                  <span>Extracción de llaves quebradas en cerradura.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    ✓
                  </div>
                  <span>Cambio de combinación y cerraduras en el acto.</span>
                </li>
              </ul>

              <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700/60 text-center">
                <p className="text-xs text-slate-400 mb-1">
                  Atención inmediata telefónica y WhatsApp
                </p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-lg font-bold text-amber-400 hover:underline"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
