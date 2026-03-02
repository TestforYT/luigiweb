import logo from "@/assets/logo.png";
import generadoLogo from "@/assets/generado-logo.png";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => (
  <footer className="bg-primary pt-16 pb-8 border-t border-primary-foreground/5">
    <div className="container mx-auto px-4 max-w-6xl">
      {/* Credits Box */}
      <div className="mb-16 rounded-2xl border border-white/10 bg-[#0A0A0A] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 group hover:border-[#00FF85]/30 transition-all duration-500">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
          <motion.div 
            animate={{ 
              y: [0, -5, 0],
              scale: [1, 1.05, 1],
              filter: [
                "drop-shadow(0 0 5px rgba(0,255,133,0.2))",
                "drop-shadow(0 0 12px rgba(0,255,133,0.4))",
                "drop-shadow(0 0 5px rgba(0,255,133,0.2))"
              ]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            className="w-20 h-20 flex items-center justify-center"
          >
            <img 
              src={generadoLogo} 
              alt="Generado Para Ti Logo" 
              className="w-full h-full object-contain"
            />
          </motion.div>
          <div>
            <p className="text-[#00FF85] font-display text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase mb-2 opacity-80">
              Estudio de Diseño & Desarrollo
            </p>
            <h3 className="text-white font-display text-2xl md:text-3xl font-bold mb-3 leading-tight tracking-tight">
              Desarrollado por <span className="text-[#00FF85]">Generado Para ti</span>
            </h3>
            <p className="text-white/50 font-body text-sm md:text-base max-w-md leading-relaxed">
              Transformamos visiones en realidades digitales de alto impacto. Especialistas en potenciar marcas personales y negocios creativos.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4">
          <a
            href="https://generadoparati.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-transparent border border-[#00FF85]/40 text-[#00FF85] px-7 py-3 rounded-full font-display font-bold text-xs md:text-sm tracking-widest hover:bg-[#00FF85] hover:text-black transition-all duration-500 group/btn shadow-[0_0_15px_rgba(0,255,133,0.1)] hover:shadow-[0_0_25px_rgba(0,255,133,0.2)]"
          >
            IMPULSA TU MARCA
            <ExternalLink size={14} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-500" />
          </a>
          <p className="text-white/20 font-body text-[9px] uppercase tracking-[0.2em]">
            Únete a nuestra red de clientes exclusivos
          </p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-primary-foreground/5 gap-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Luigi" className="h-6 invert opacity-80" />
          <span className="font-display text-[13px] font-medium text-primary-foreground/60 tracking-tight">
            Luis Gerardo A.R — Fotografía Profesional
          </span>
        </div>
        <p className="text-primary-foreground/40 font-body text-[11px] tracking-wide">
          © {new Date().getFullYear()} Todos los derechos reservados.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;

