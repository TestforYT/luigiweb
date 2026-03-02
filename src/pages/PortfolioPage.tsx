import { useState, useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Lightbox from "@/components/Lightbox";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/* ─── Image data organized by PDF structure ─── */

interface SubCategory {
  title: string;
  images: string[];
}

interface Category {
  id: string;
  title: string;
  subtitle: string;
  dark: boolean;
  subcategories: SubCategory[];
}

const portfolioData: Category[] = [
  {
    id: "deportiva",
    title: "Fotografía Deportiva",
    subtitle: "Capturando el movimiento, la energía y la intensidad del deporte.",
    dark: false,
    subcategories: [
      {
        title: "Movimiento — CONA",
        images: Array.from({ length: 6 }, (_, i) => `/portfolio/dep-mov-${i + 1}.jpg`),
      },
      {
        title: "Boxeo",
        images: Array.from({ length: 11 }, (_, i) => `/portfolio/dep-box-${i + 1}.jpg`),
      },
      {
        title: "Atletismo",
        images: Array.from({ length: 10 }, (_, i) => `/portfolio/dep-atl-${i + 1}.jpg`),
      },
    ],
  },
  {
    id: "artistico",
    title: "Registro Artístico",
    subtitle: "Fidelidad creativa al servicio de la visión del artista.",
    dark: true,
    subcategories: [
      {
        title: "Open Studio UDLAP — Puebla",
        images: Array.from({ length: 2 }, (_, i) => `/portfolio/art-studio-${i + 1}.jpg`),
      },
      {
        title: "Premiación Maruchan Sopart 2024 — CDMX",
        images: Array.from({ length: 4 }, (_, i) => `/portfolio/art-maruchan-${i + 1}.jpg`),
      },
      {
        title: "Performance José Ruiz",
        images: Array.from({ length: 5 }, (_, i) => `/portfolio/art-perf-${i + 1}.jpg`),
      },
      {
        title: "Expo X José Ruiz",
        images: Array.from({ length: 4 }, (_, i) => `/portfolio/art-expo-${i + 1}.jpg`),
      },
      {
        title: "Habitantes del Insomnio — Sofilote",
        images: Array.from({ length: 14 }, (_, i) => `/portfolio/art-hab-${i + 1}.jpg`),
      },
    ],
  },
  {
    id: "eventos",
    title: "Fotografía de Eventos",
    subtitle: "Memorias que merecen ser conservadas con nobleza y autenticidad.",
    dark: false,
    subcategories: [
      {
        title: "Cobertura de Eventos",
        images: Array.from({ length: 9 }, (_, i) => `/portfolio/evt-${i + 1}.jpg`),
      },
    ],
  },
  {
    id: "creativa",
    title: "Fotografía Creativa",
    subtitle: "Experimentación constante para mantener viva la esencia del momento.",
    dark: true,
    subcategories: [
      {
        title: "Experimentación Visual",
        images: Array.from({ length: 9 }, (_, i) => `/portfolio/cre-${i + 1}.jpg`),
      },
    ],
  },
];

/* ─── Animated Section ─── */

const CategorySection = ({
  category,
  onImageClick,
}: {
  category: Category;
  onImageClick: (images: string[], index: number) => void;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className={`py-20 lg:py-28 ${category.dark ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"}`}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Category header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold">{category.title}</h2>
          <div className="w-16 h-1 bg-accent mt-4 mb-4" />
          <p className="font-body text-lg opacity-70 max-w-2xl">{category.subtitle}</p>
        </motion.div>

        {/* Subcategories */}
        {category.subcategories.map((sub, subIdx) => (
          <div key={sub.title} className="mb-16 last:mb-0">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: subIdx * 0.1 }}
              className="font-display text-xl md:text-2xl font-semibold mb-8 flex items-center gap-3"
            >
              <span className="w-8 h-[2px] bg-accent inline-block" />
              {sub.title}
            </motion.h3>

            {/* Masonry-like grid */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {sub.images.map((src, imgIdx) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: Math.min(imgIdx * 0.05, 0.5) }}
                  className="break-inside-avoid group relative overflow-hidden cursor-pointer"
                  onClick={() => onImageClick(sub.images, imgIdx)}
                >
                  <img
                    src={src}
                    alt={`${sub.title} — ${imgIdx + 1}`}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ─── Page ─── */

const PortfolioPage = () => {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  const openLightbox = useCallback((images: string[], index: number) => {
    setLightbox({ images, index });
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const nextImage = useCallback(() => {
    if (!lightbox) return;
    setLightbox((prev) =>
      prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
    );
  }, [lightbox]);

  const prevImage = useCallback(() => {
    if (!lightbox) return;
    setLightbox((prev) =>
      prev ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : null
    );
  }, [lightbox]);

  return (
    <>
      <Header />

      {/* Hero banner */}
      <section className="pt-28 pb-16 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 max-w-7xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-accent font-body text-sm mb-8 hover:underline"
          >
            <ArrowLeft size={16} /> Volver al inicio
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold"
          >
            Portafolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-body text-lg opacity-70 mt-4 max-w-2xl"
          >
            Una selección curada de mi trabajo en fotografía deportiva, registro artístico, eventos y experimentación creativa.
          </motion.p>
          <div className="w-20 h-1 bg-accent mt-6" />

          {/* Quick nav */}
          <div className="flex flex-wrap gap-3 mt-10">
            {portfolioData.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="px-5 py-2 text-sm font-body tracking-wide border border-secondary-foreground/30 text-secondary-foreground/70 hover:border-accent hover:text-accent transition-all duration-200"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {portfolioData.map((cat) => (
        <div key={cat.id} id={cat.id}>
          <CategorySection category={cat} onImageClick={openLightbox} />
        </div>
      ))}

      <Footer />

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          images={lightbox.images}
          currentIndex={lightbox.index}
          isOpen={true}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
    </>
  );
};

export default PortfolioPage;
