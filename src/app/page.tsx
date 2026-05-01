"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Award, DollarSign, Headphones, ShieldCheck, Truck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="none"
        cardStyle="gradient-mesh"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Inicio",
          id: "hero",
        },
        {
          name: "Productos",
          id: "products",
        },
        {
          name: "Contacto",
          id: "contact",
        },
      ]}
      brandName="MegaContainer"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      title="Contenedores Premium en Guayaquil"
      description="Venta de 20ft, 40ft High Cube y Refrigerados. Entrega inmediata • Precios competitivos • Stock disponible."
      buttons={[
        {
          text: "Cotizar por WhatsApp",
          href: "https://wa.me/593959137224",
        },
        {
          text: "Llamar ahora",
          href: "tel:0959137224",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/scene-with-photorealistic-logistics-operations-proceedings_23-2151468894.jpg"
      imageAlt="shipping container terminal premium"
      mediaAnimation="opacity"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/side-view-cargo-container-ship_1359-275.jpg",
          alt: "Side view of Cargo container ship",
        },
        {
          src: "http://img.b2bpic.net/free-photo/full-shot-man-near-storage-units_23-2148902564.jpg",
          alt: "Full shot man near storage units",
        },
        {
          src: "http://img.b2bpic.net/free-photo/scene-with-photorealistic-logistics-operations-proceedings_23-2151468844.jpg",
          alt: "Scene with photorealistic logistics operations and proceedings",
        },
        {
          src: "http://img.b2bpic.net/free-photo/african-woman-red-marsala-top-jeans-posed-indoor_627829-12303.jpg",
          alt: "African woman in red marsala top and jeans posed indoor",
        },
        {
          src: "http://img.b2bpic.net/free-photo/containers-liquid-soap-shampoo-with-dispenser-is-sold-supermarket_169016-49694.jpg",
          alt: "Containers for liquid soap or shampoo with a dispenser is sold in a supermarket",
        },
      ]}
      avatarText="+500 contenedores entregados"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Certificación ISO",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Envío Express",
          icon: Truck,
        },
        {
          type: "text-icon",
          text: "Garantía Extendida",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "Soporte 24/7",
          icon: Headphones,
        },
        {
          type: "text-icon",
          text: "Precios Directos",
          icon: DollarSign,
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Contenedor 20 Pies",
          price: "Stock Disponible",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girl-have-fun-with-presents_1157-29692.jpg",
        },
        {
          id: "p2",
          name: "Contenedor 40 Pies HC",
          price: "Stock Disponible",
          imageSrc: "http://img.b2bpic.net/free-photo/shipping-containers-stacked-port_23-2152005479.jpg",
        },
        {
          id: "p3",
          name: "Contenedor Ref 40HC",
          price: "Cotizar ahora",
          imageSrc: "http://img.b2bpic.net/free-photo/iron-steel-material-storage_1127-3261.jpg",
        },
      ]}
      title="Nuestra Solución Logística"
      description="Contenedores de alta gama para todo tipo de almacenamiento."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Entrega Inmediata",
          description: "Soluciones logísticas rápidas en Guayaquil.",
          imageSrc: "http://img.b2bpic.net/free-photo/wallpaper-sheet-tread-surface-urban-material_1421-623.jpg",
        },
        {
          title: "Stock Permanente",
          description: "Gran inventario disponible hoy.",
          imageSrc: "http://img.b2bpic.net/free-photo/shipping-container-filled-with-boxes_23-2152001519.jpg",
        },
        {
          title: "Calidad Premium",
          description: "Contenedores certificados sin intermediarios.",
          imageSrc: "http://img.b2bpic.net/free-photo/assortment-with-food-containers-shelf_23-2148927378.jpg",
        },
      ]}
      title="¿Por qué MegaContainer?"
      description="Excelencia operativa y garantía total."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Lo que dicen nuestros aliados"
      description="La confianza de las empresas más importantes de Guayaquil nos respalda."
      testimonials={[
        {
          id: "t1",
          name: "Carlos Velez",
          role: "Gerente de Logística",
          testimonial: "MegaContainer superó nuestras expectativas en tiempos de entrega.",
          imageSrc: "http://img.b2bpic.net/free-photo/shipping-containers-cargo-port_23-2151998720.jpg",
        },
        {
          id: "t2",
          name: "Ana Zambrano",
          role: "Directora de Operaciones",
          testimonial: "Calidad excepcional en los contenedores refrigerados.",
          imageSrc: "http://img.b2bpic.net/free-photo/factory_23-2148098549.jpg",
        },
        {
          id: "t3",
          name: "Roberto Ruiz",
          role: "Exportador",
          testimonial: "Los mejores precios del mercado y atención inmediata.",
          imageSrc: "http://img.b2bpic.net/free-photo/forklift-is-lifting-oil-barrels-made-united-arab-emirates-warehouse_35913-3139.jpg",
        },
        {
          id: "t4",
          name: "Sofia Mera",
          role: "Importadora",
          testimonial: "El servicio de seguimiento es impecable.",
          imageSrc: "http://img.b2bpic.net/free-photo/scene-with-photorealistic-logistics-operations-proceedings_23-2151468892.jpg",
        },
      ]}
    />
  </div>

  <div id="cta" data-section="cta">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="¿Necesitas un contenedor hoy mismo?"
      description="Contáctanos ahora y recibe una atención personalizada."
      imageSrc="http://img.b2bpic.net/free-photo/vinyl-record-detail_469584-10.jpg"
      mediaAnimation="slide-up"
      buttonText="Hablar por WhatsApp"
      onSubmit={(email) => console.log(email)}
      tag="Contacto"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Empresa",
          items: [
            {
              label: "Quiénes somos",
              href: "#",
            },
            {
              label: "Servicios",
              href: "#products",
            },
          ],
        },
        {
          title: "Contacto",
          items: [
            {
              label: "WhatsApp: 0959137224",
              href: "https://wa.me/593959137224",
            },
            {
              label: "Guayaquil, Ecuador",
              href: "#",
            },
          ],
        },
      ]}
      logoText="MegaContainer"
      copyrightText="© 2025 MegaContainer. Todos los derechos reservados."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
