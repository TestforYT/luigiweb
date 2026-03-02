import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, Instagram } from "lucide-react";
import aboutPhoto from "@/assets/about-photo.jpg";

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sobre-mi" className="py-24 lg:py-32 bg-background overflow-x-hidden" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <img
              src={aboutPhoto}
              alt="Luis Gerardo A.R - Fotógrafo"
              className="w-full max-w-md mx-auto grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Sobre el Fotógrafo
            </h2>
            <div className="w-12 h-1 bg-accent mb-6" />
            <p className="text-muted-foreground leading-relaxed mb-8">
              Luis Gerardo es fotógrafo de Puebla especializado en capturar movimiento, emoción y autenticidad
              a través del uso creativo del flash y técnicas experimentales. Su trabajo combina la energía del
              momento con una visión artística que transforma cada imagen en una pieza única.
            </p>

            <div className="space-y-4 mb-8">
              <a href="tel:2221895891" className="flex items-center gap-3 text-foreground hover:text-accent transition-colors group">
                <Phone size={18} className="text-accent" />
                <span className="text-sm">222 189 5891</span>
              </a>
              <a href="mailto:luigiambrosioreyes@gmail.com" className="flex items-center gap-3 text-foreground hover:text-accent transition-colors">
                <Mail size={18} className="text-accent" />
                <span className="text-sm">luigiambrosioreyes@gmail.com</span>
              </a>
              <a href="https://instagram.com/luigi_0807" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-foreground hover:text-accent transition-colors">
                <Instagram size={18} className="text-accent" />
                <span className="text-sm">@luigi_0807</span>
              </a>
            </div>

            <a
              href="https://wa.me/522221895891"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-accent text-accent-foreground px-8 py-3 font-semibold text-sm tracking-wide hover:bg-accent/90 transition-colors duration-200"
            >
              Escríbeme Ahora
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
