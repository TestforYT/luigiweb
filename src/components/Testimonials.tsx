import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mariana López",
    role: "Organizadora de Eventos",
    text: "Luigi capturó cada momento de nuestra boda como si fuera una película. Su ojo para el detalle y la emoción es increíble.",
  },
  {
    name: "Carlos Mendoza",
    role: "Director Deportivo",
    text: "Las fotos de nuestros torneos siempre tienen una energía que ningún otro fotógrafo logra. Profesional y puntual.",
  },
  {
    name: "Andrea Ruiz",
    role: "Artista Visual",
    text: "Trabajar con Luis fue una experiencia creativa única. Entiende la visión artística y la lleva más allá de lo esperado.",
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32 bg-secondary" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Lo que dicen mis clientes
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card p-8 group hover:shadow-lg transition-shadow duration-300 relative"
            >
              <Quote className="text-accent/30 mb-4" size={28} />
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-display font-semibold text-foreground">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
