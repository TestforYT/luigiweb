import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Eye, Heart, Zap, Clock } from "lucide-react";

const reasons = [
  { icon: Eye, title: "Estilo auténtico y expresivo", desc: "Una mirada única que busca lo extraordinario en cada escena." },
  { icon: Heart, title: "Fidelidad creativa", desc: "Cada proyecto refleja la esencia real del momento sin artificios." },
  { icon: Zap, title: "Experiencia en eventos reales", desc: "Años cubriendo conciertos, deportes, bodas y proyectos artísticos." },
  { icon: Clock, title: "Entregas profesionales y puntuales", desc: "Resultados de calidad en tiempos acordados, siempre." },
];

const WhyMe = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32 bg-surface-dark" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-surface-dark-foreground">
            ¿Por qué trabajar conmigo?
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <r.icon className="mx-auto text-accent mb-4" size={36} strokeWidth={1.5} />
              <h3 className="font-display text-lg font-semibold text-surface-dark-foreground mb-2">{r.title}</h3>
              <p className="text-surface-dark-foreground/60 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#contacto"
            className="inline-block bg-accent text-accent-foreground px-8 py-3 font-semibold text-sm tracking-wide hover:bg-accent/90 transition-colors duration-200"
          >
            Solicitar Información
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyMe;
