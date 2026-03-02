import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-x-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Fotografía profesional de evento"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight max-w-5xl mx-auto"
        >
          Fotografía Profesional que{" "}
          <span className="text-accent">Captura</span> lo que Otros No Ven
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto font-body"
        >
          Cobertura de eventos, fotografía deportiva y proyectos creativos en Puebla y CDMX.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#portafolio"
            className="border-2 border-primary-foreground text-primary-foreground px-8 py-3 font-semibold text-sm tracking-wide hover:bg-primary-foreground hover:text-primary transition-all duration-300"
          >
            Ver Portafolio
          </a>
          <a
            href="#contacto"
            className="bg-accent text-accent-foreground px-8 py-3 font-semibold text-sm tracking-wide hover:bg-accent/90 transition-all duration-300"
          >
            Solicitar Cotización
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="text-primary-foreground/60" size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
