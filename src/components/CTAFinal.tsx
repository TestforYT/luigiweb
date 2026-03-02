import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ctaBg from "@/assets/cta-bg.jpg";

const CTAFinal = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden" ref={ref}>
      <div className="absolute inset-0">
        <img src={ctaBg} alt="Evento en vivo" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-center px-4"
      >
        <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground max-w-3xl mx-auto leading-tight">
          Tu evento merece algo más que fotos comunes.
        </h2>
        <a
          href="#contacto"
          className="inline-block mt-10 bg-accent text-accent-foreground px-10 py-4 font-semibold text-lg tracking-wide hover:bg-accent/90 transition-colors duration-200"
        >
          Reservar Fecha
        </a>
      </motion.div>
    </section>
  );
};

export default CTAFinal;
