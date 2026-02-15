import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Leaf, Heart, Recycle, FlaskConical, Star, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-claude.jpg";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const featured = products.filter((p) =>
  ["vitamin-c-glow", "daily-barrier", "hyaluronic-plump", "mineral-shield"].includes(p.id)
);

const benefits = [
  { icon: Leaf, label: "100% Natural" },
  { icon: Heart, label: "Cruelty Free" },
  { icon: Recycle, label: "Packaging Reciclable" },
  { icon: FlaskConical, label: "Sin Sintéticos Agresivos" },
];

const testimonials = [
  { name: "Laura M.", text: "Mi piel nunca había estado tan bien. La rutina de KLAÜDE es simple y funciona de verdad.", rating: 5 },
  { name: "Ana G.", text: "Me encanta la transparencia de los ingredientes. Por fin una marca que no complica las cosas.", rating: 5 },
  { name: "María P.", text: "El sérum iluminador es increíble. Luminosidad real desde la primera semana.", rating: 5 },
];

const Index = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="KLAÜDE beauty" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-xl"
          >
            <h1 className="font-display text-4xl md:text-6xl font-light text-background leading-[1.1] mb-6">
              Belleza que nace de la naturaleza
            </h1>
            <p className="font-body text-sm md:text-base text-background/80 mb-10 max-w-md leading-relaxed">
              Descubre nuestra línea de productos elaborados con ingredientes 100% naturales, diseñados para cada tipo de piel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="inline-block px-8 py-3.5 bg-background text-foreground text-xs uppercase tracking-[0.2em] font-body hover:bg-background/90 transition-colors text-center"
              >
                Explorar productos
              </Link>
              <Link
                to="/skin-quiz"
                className="inline-block px-8 py-3.5 border border-background text-background text-xs uppercase tracking-[0.2em] font-body hover:bg-background hover:text-foreground transition-colors text-center"
              >
                Descubre tu piel
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6 font-body">
              Nuestra Filosofía
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light leading-relaxed text-foreground">
              Creemos en fórmulas limpias, eficaces y sin complicaciones.
              <span className="text-primary"> 100% natural.</span> Sin excesos.
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3 font-body">
              Selección
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-foreground">
              Productos Destacados
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-block px-8 py-3.5 border border-foreground text-foreground text-xs uppercase tracking-[0.2em] font-body hover:bg-foreground hover:text-background transition-colors"
            >
              Ver todo
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {benefits.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <b.icon size={28} strokeWidth={1.2} className="mx-auto mb-4 text-primary" />
                <p className="font-body text-xs uppercase tracking-[0.15em] text-foreground">{b.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-secondary/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3 font-body">
              Opiniones
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-foreground">
              Lo que dicen nuestras clientas
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="bg-background p-8 border border-border"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="font-body text-sm text-foreground leading-relaxed mb-4">"{t.text}"</p>
                <p className="font-body text-xs text-muted-foreground uppercase tracking-[0.1em]">{t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
