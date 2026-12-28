import React from "react";
import { siteConfig } from "../../data/siteConfig";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";

export const ContactZone: React.FC = () => {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`;

  return (
    <section
      id="contacto"
      className="py-20 bg-slate-900 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            Contacto y Cobertura
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
            ¿Dónde estamos y cómo contactarnos?
          </h2>
          <p className="text-slate-400 mt-3 text-lg">
            Móviles de urgencia distribuidos en toda la zona para una respuesta
            inmediata.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Info Card / Schedule / Coverage */}
          <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div className="space-y-6">
              {/* Horarios */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg mb-1">
                    Horarios de Atención
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {siteConfig.schedule}
                  </p>
                </div>
              </div>

              {/* Zona de Cobertura */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg mb-2">
                    Zona de Cobertura
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {siteConfig.coverageArea.map((zone, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium px-3 py-1 rounded-lg"
                      >
                        {zone}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Contact Buttons */}
            <div className="mt-8 pt-6 border-t border-slate-800 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-accent hover:bg-amber-600 text-primary font-bold py-3.5 px-4 rounded-xl text-sm shadow transition"
              >
                <MessageCircle className="w-5 h-5 fill-primary" />
                <span>Escribir por WhatsApp</span>
              </a>
              <a
                href={`tel:${siteConfig.phone}`}
                className="w-full flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3.5 px-4 rounded-xl text-sm border border-slate-700 transition"
              >
                <Phone className="w-5 h-5 text-amber-400" />
                <span>Llamar: {siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col min-h-[400px]">
            <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <span className="text-sm font-semibold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>Área de Operación y Cobertura</span>
              </span>
              <span className="text-xs text-slate-400">
                Cobertura móvil 24hs
              </span>
            </div>

            {/* Map Iframe */}
            <div className="flex-grow relative bg-slate-900/50 w-full h-full min-h-[350px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1428.7097891032229!2d-60.57060704668212!3d-31.604714462433954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2sar!4v1798416716313!5m2!1ses-419!2sar"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "350px" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Ubicación y Cobertura Cerrajería"
                className="w-full h-full absolute inset-0"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
