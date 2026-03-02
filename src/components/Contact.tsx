import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, Instagram, Send } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  nombre: z.string().trim().min(1, "Nombre requerido").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  tipo: z.string().trim().min(1, "Selecciona un tipo"),
  fecha: z.string().optional(),
  mensaje: z.string().trim().min(1, "Escribe un mensaje").max(2000),
});

type FormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState<FormData>({ nombre: "", email: "", tipo: "", fecha: "", mensaje: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof FormData;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    // Build WhatsApp message
    const msg = encodeURIComponent(
      `Hola, soy ${form.nombre}. Tipo: ${form.tipo}. Fecha: ${form.fecha || "Por definir"}. ${form.mensaje}`
    );
    window.open(`https://wa.me/522221895891?text=${msg}`, "_blank");
    setSent(true);
  };

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const inputClass = "w-full bg-transparent border-b-2 border-border py-3 px-1 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent transition-colors";
  const inputClassDark = "w-full bg-transparent border-b-2 border-primary-foreground/20 py-3 px-1 text-primary-foreground placeholder:text-primary-foreground/40 text-sm focus:outline-none focus:border-accent transition-colors";

  return (
    <section id="contacto" className="py-0" ref={ref}>
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Left - Form on light */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-background p-8 lg:p-16 flex items-center"
        >
          <div className="w-full max-w-md mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Hablemos de tu proyecto
            </h2>
            <div className="w-12 h-1 bg-accent mb-8" />

            {sent ? (
              <div className="text-center py-12">
                <div className="text-accent text-5xl mb-4">✓</div>
                <p className="font-display text-xl text-foreground">¡Mensaje enviado!</p>
                <p className="text-muted-foreground text-sm mt-2">Te responderé lo antes posible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input type="text" placeholder="Nombre" value={form.nombre} onChange={(e) => update("nombre", e.target.value)} className={inputClass} />
                  {errors.nombre && <p className="text-accent text-xs mt-1">{errors.nombre}</p>}
                </div>
                <div>
                  <input type="email" placeholder="Email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputClass} />
                  {errors.email && <p className="text-accent text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <select value={form.tipo} onChange={(e) => update("tipo", e.target.value)} className={`${inputClass} appearance-none`}>
                    <option value="">Tipo de evento</option>
                    <option value="Boda">Boda</option>
                    <option value="Evento Social">Evento Social</option>
                    <option value="Deportivo">Deportivo</option>
                    <option value="Artístico">Artístico</option>
                    <option value="Corporativo">Corporativo</option>
                    <option value="Otro">Otro</option>
                  </select>
                  {errors.tipo && <p className="text-accent text-xs mt-1">{errors.tipo}</p>}
                </div>
                <div>
                  <input type="date" value={form.fecha} onChange={(e) => update("fecha", e.target.value)} className={inputClass} />
                </div>
                <div>
                  <textarea placeholder="Cuéntame sobre tu proyecto..." value={form.mensaje} onChange={(e) => update("mensaje", e.target.value)} rows={3} className={`${inputClass} resize-none`} />
                  {errors.mensaje && <p className="text-accent text-xs mt-1">{errors.mensaje}</p>}
                </div>
                <button
                  type="submit"
                  className="bg-accent text-accent-foreground px-8 py-3 font-semibold text-sm tracking-wide hover:bg-accent/90 transition-all duration-200 flex items-center gap-2 group"
                >
                  Enviar Mensaje
                  <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </motion.div>

        {/* Right - Info on dark */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-surface-dark p-8 lg:p-16 flex items-center"
        >
          <div className="w-full max-w-md mx-auto">
            <h3 className="font-display text-2xl font-bold text-surface-dark-foreground mb-8">
              Contacto directo
            </h3>
            <div className="space-y-6">
              <a href="tel:2221895891" className="flex items-center gap-4 text-surface-dark-foreground/80 hover:text-accent transition-colors group">
                <Phone size={20} className="text-accent" />
                <div>
                  <p className="text-xs text-surface-dark-foreground/40">Teléfono</p>
                  <p className="text-sm">222 189 5891</p>
                </div>
              </a>
              <a href="mailto:luigiambrosioreyes@gmail.com" className="flex items-center gap-4 text-surface-dark-foreground/80 hover:text-accent transition-colors">
                <Mail size={20} className="text-accent" />
                <div>
                  <p className="text-xs text-surface-dark-foreground/40">Email</p>
                  <p className="text-sm">luigiambrosioreyes@gmail.com</p>
                </div>
              </a>
              <a href="https://instagram.com/luigi_0807" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-surface-dark-foreground/80 hover:text-accent transition-colors">
                <Instagram size={20} className="text-accent" />
                <div>
                  <p className="text-xs text-surface-dark-foreground/40">Instagram</p>
                  <p className="text-sm">@luigi_0807</p>
                </div>
              </a>
            </div>

            <div className="mt-12">
              <a
                href="https://wa.me/522221895891"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-2 border-accent text-accent px-8 py-3 font-semibold text-sm tracking-wide hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              >
                WhatsApp Directo
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
