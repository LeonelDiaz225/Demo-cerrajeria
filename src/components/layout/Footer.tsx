import React from "react";
import { siteConfig } from "../../data/siteConfig";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-xl">🔑</span>
              <span className="font-bold text-white text-lg">
                {siteConfig.businessName}
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-4">{siteConfig.tagline}</p>
            <p className="text-xs text-slate-500">{siteConfig.schedule}</p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#servicios"
                  className="hover:text-amber-400 transition"
                >
                  Servicios
                </a>
              </li>
              <li>
                <a
                  href="#beneficios"
                  className="hover:text-amber-400 transition"
                >
                  Por qué elegirnos
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-amber-400 transition">
                  Zona de Cobertura
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-amber-400 transition">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Contacto Directo
            </h4>
            <p className="text-sm text-slate-300 mb-2">Teléfono / Urgencias:</p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="text-amber-400 font-bold text-lg block mb-4"
            >
              {siteConfig.phoneDisplay}
            </a>
            <p className="text-xs text-slate-500">
              Servicio matriculado con cobertura en toda la Capital de Santa Fe
              y alrededores.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {siteConfig.businessName}. Todos los
            derechos reservados.
          </p>
          <p className="mt-2 sm:mt-0">
            Plantilla base de cerrajería profesional - Alta conversión
          </p>
        </div>
      </div>
    </footer>
  );
};
