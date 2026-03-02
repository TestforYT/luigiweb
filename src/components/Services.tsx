import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Camera, Trophy, Palette, Sparkles, Film } from "lucide-react";

const services = [
  { icon: Camera, title: "Eventos Sociales", desc: "Bodas, fiestas, celebraciones. Cada momento capturado con intención y estilo." },
  { icon: Trophy, title: "Cobertura Deportiva", desc: "Acción, velocidad y emoción congelados en el instante perfecto." },
  { icon: Palette, title: "Registro Artístico", desc: "Documentación visual de exposiciones, performances y arte en movimiento." },
  { icon: Sparkles, title: "Fotografía Creativa", desc: "Proyectos experimentales con flash, larga exposición y técnicas únicas." },
  { icon: Film, title: "Producción Visual", desc: "Contenido visual completo para marcas, artistas y proyectos personales." },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicios" className="py-24 lg:py-32 bg-background overflow-x-hidden" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            ¿Qué tipo de proyectos realizo?
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group border-2 border-border p-8 hover:border-accent transition-colors duration-300 bg-card"
            >
              <svc.icon className="text-accent mb-4" size={32} strokeWidth={1.5} />
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{svc.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{svc.desc}</p>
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
            Agenda tu Fecha
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
