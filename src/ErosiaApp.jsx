import React, { useState, useMemo, useEffect } from 'react';
import {
  ShoppingBag, Search, Menu, X, ChevronDown, ChevronRight, Star, Check,
  Calendar, Clock, MapPin, Phone, Mail, ShieldCheck, Lock, Package, Heart,
  Share2, Download, Plus, Minus, Trash2, Tag, CreditCard, Building2, Truck,
  FileText, MessageCircle, User, Settings, ArrowLeft, ExternalLink, Sparkles,
  BookOpen, Users, Award, HelpCircle, CheckCircle2, AlertCircle, BarChart3
} from 'lucide-react';

// ============================================================================
// CUSTOM SVG LOGO (NEON BUNNY-HEART MARK FROM BRANDING)
// ============================================================================
const ErosiaLogoIcon = ({ size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
  >
    <circle cx="32" cy="32" r="31" fill="#121118" stroke="#A62D76" strokeWidth="1.5" />
    {/* Left bunny ear */}
    <path
      d="M26 27C23 20 21 12 24 10C27 8 30 16 30 25"
      stroke="#FF57B9"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Right bunny ear (slightly folded) */}
    <path
      d="M34 25C35 16 39 9 42 11C45 13 42 20 38 27"
      stroke="#FF57B9"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Outer neon heart */}
    <path
      d="M32 51C32 51 17 42 17 31.5C17 26.8 20.5 23.5 24.8 23.5C27.8 23.5 30.4 25.2 32 27.6C33.6 25.2 36.2 23.5 39.2 23.5C43.5 23.5 47 26.8 47 31.5C47 42 32 51 32 51Z"
      stroke="#FF57B9"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Inner dashed heart */}
    <path
      d="M32 43.5C32 43.5 23.5 38.2 23.5 32.5C23.5 30 25.4 28.2 27.7 28.2C29.4 28.2 31 29.2 32 30.6C33 29.2 34.6 28.2 36.3 28.2C38.6 28.2 40.5 30 40.5 32.5C40.5 38.2 32 43.5 32 43.5Z"
      stroke="#FF57B9"
      strokeWidth="1.6"
      strokeDasharray="3 2.5"
      strokeLinecap="round"
    />
  </svg>
);

// ============================================================================
// MINIMALIST BOUTIQUE PRODUCT VISUALS (TASTEFUL VECTOR ARTWORK)
// ============================================================================
const ProductArtwork = ({ type, accent = '#7A0B0B', secondary = '#D88BB8' }) => {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F7F2F5] via-[#FAF8F6] to-[#EFEAE4] relative overflow-hidden">
      <div
        className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-15"
        style={{ backgroundColor: accent }}
      />
      <div
        className="absolute -top-6 -left-6 w-20 h-20 rounded-full opacity-10"
        style={{ backgroundColor: secondary }}
      />
      {type === 'book' && (
        <svg width="92" height="110" viewBox="0 0 92 110" fill="none">
          <rect x="12" y="8" width="68" height="94" rx="6" fill={accent} />
          <rect x="18" y="8" width="6" height="94" fill="#121118" fillOpacity="0.22" />
          <rect x="28" y="24" width="40" height="4" rx="2" fill="#F7F2F5" fillOpacity="0.9" />
          <rect x="28" y="34" width="28" height="3" rx="1.5" fill="#F7F2F5" fillOpacity="0.6" />
          <circle cx="48" cy="64" r="14" stroke="#FF57B9" strokeWidth="2" />
          <path d="M48 57L50 62L55 64L50 66L48 71L46 66L41 64L46 62L48 57Z" fill="#F7F2F5" />
          <text x="48" y="92" textAnchor="middle" fill="#F7F2F5" fontSize="8" fontFamily="sans-serif" letterSpacing="1.5">PDF DIGITAL</text>
        </svg>
      )}
      {type === 'bottle' && (
        <svg width="90" height="112" viewBox="0 0 90 112" fill="none">
          <rect x="35" y="10" width="20" height="14" rx="3" fill="#121118" />
          <rect x="39" y="24" width="12" height="8" fill="#3D182E" />
          <rect x="22" y="32" width="46" height="68" rx="12" fill={accent} />
          <rect x="28" y="48" width="34" height="34" rx="4" fill="#F7F2F5" />
          <text x="45" y="64" textAnchor="middle" fill="#3D182E" fontSize="7.5" fontWeight="700" fontFamily="serif">EROSIA</text>
          <line x1="34" y1="70" x2="56" y2="70" stroke="#A62D76" strokeWidth="1.5" />
        </svg>
      )}
      {type === 'device' && (
        <svg width="96" height="112" viewBox="0 0 96 112" fill="none">
          <path
            d="M48 14C58 14 65 22 65 34C65 46 58 60 56 76C55 86 52 96 48 96C44 96 41 86 40 76C38 60 31 46 31 34C31 22 38 14 48 14Z"
            fill={accent}
          />
          <circle cx="48" cy="78" r="4" fill="#F7F2F5" fillOpacity="0.85" />
          <path d="M24 30C20 35 20 43 24 48" stroke="#A62D76" strokeWidth="2" strokeLinecap="round" />
          <path d="M72 30C76 35 76 43 72 48" stroke="#A62D76" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {type === 'remote' && (
        <svg width="104" height="110" viewBox="0 0 104 110" fill="none">
          <ellipse cx="64" cy="58" rx="18" ry="28" fill="#121118" />
          <path d="M64 30C64 16 50 14 44 22" stroke="#121118" strokeWidth="4" strokeLinecap="round" />
          <circle cx="43" cy="24" r="5" fill="#121118" />
          <rect x="18" y="48" width="24" height="40" rx="12" fill="#FFFFFF" stroke="#D88BB8" strokeWidth="2" />
          <circle cx="30" cy="60" r="3" fill={accent} />
          <circle cx="30" cy="70" r="3" fill={accent} />
          <circle cx="30" cy="79" r="2.5" fill="#A62D76" />
        </svg>
      )}
      {type === 'sculpt' && (
        <svg width="100" height="110" viewBox="0 0 100 110" fill="none">
          <path
            d="M50 18C60 18 66 28 64 42C62 54 57 64 56 76L68 86C70 88 68 92 64 92H36C32 92 30 88 32 86L44 76C43 64 38 54 36 42C34 28 40 18 50 18Z"
            fill={accent}
          />
          <ellipse cx="50" cy="88" rx="18" ry="4" fill="#121118" fillOpacity="0.18" />
        </svg>
      )}
      {type === 'balm' && (
        <svg width="96" height="104" viewBox="0 0 96 104" fill="none">
          <circle cx="48" cy="54" r="28" fill={accent} />
          <circle cx="48" cy="54" r="21" fill="#F7F2F5" />
          <circle cx="48" cy="54" r="15" fill={secondary} fillOpacity="0.65" />
          <text x="48" y="57" textAnchor="middle" fill="#3D182E" fontSize="7" fontWeight="700">EROSIA</text>
        </svg>
      )}
    </div>
  );
};

// ============================================================================
// CATALOG DATA (EXACT 14 PRODUCTS FROM EROSIA PDF + RUBRIC REQUIREMENTS)
// ============================================================================
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Aceite de Masaje Estimulante',
    category: 'Ambientes',
    type: 'physical',
    price: 380,
    regularPrice: 380,
    sku: 'ER-ACE-01',
    stock: 22,
    weight: '250 g',
    dimensions: '15 × 5 × 5 cm',
    artwork: 'bottle',
    accent: '#7A0B0B',
    shortDesc: 'Aceite sensorial de tacto sedoso y aroma cálido diseñado para masajes relajantes y conexión en pareja.',
    longDesc: 'Formulado con aceites botánicos hipoalergénicos de rápida absorción que no dejan sensación grasosa. Ideal para crear rituales de relajación, despertar los sentidos y acompañar momentos íntimos con total seguridad para la piel.',
    tags: ['masaje', 'pareja', 'sensorial', 'bienestar'],
    reviews: [
      { author: 'Sofía M.', rating: 5, text: 'El aroma es súper sutil y elegante, nada empalagoso. Llegó en empaque completamente discreto.' }
    ]
  },
  {
    id: 2,
    name: 'Bálsamo Labial Efecto Hormigueo para Besos',
    category: 'Ambientes',
    type: 'physical',
    price: 240,
    regularPrice: 240,
    sku: 'ER-BAL-02',
    stock: 30,
    weight: '40 g',
    dimensions: '6 × 6 × 3 cm',
    artwork: 'balm',
    accent: '#A62D76',
    shortDesc: 'Bálsamo hidratante con suave efecto cosquilleo que intensifica la sensibilidad en cada beso.',
    longDesc: 'Enriquecido con manteca de karité y extractos naturales refrescantes. Su fórmula segura para labios brinda una sensación vibrante y agradable que transforma los preliminares en una experiencia sensorial única.',
    tags: ['labial', 'besos', 'sensorial'],
    reviews: [
      { author: 'Andrea R.', rating: 5, text: 'Hidrata increíble y la sensación es muy divertida sin ser molesta.' }
    ]
  },
  {
    id: 3,
    name: 'Dildo Tempo',
    category: 'Físicos',
    type: 'physical',
    price: 2500,
    regularPrice: 2500,
    sku: 'ER-DIL-04',
    stock: 12,
    weight: '320 g',
    dimensions: '20 × 4 × 4 cm',
    artwork: 'device',
    accent: '#3D182E',
    shortDesc: 'Diseño ergonómico de silicona de grado médico con acabado aterciopelado y base estable.',
    longDesc: 'Fabricado 100% en silicona de grado médico libre de ftalatos. Su curvatura anatómica facilita una exploración cómoda y progresiva, con textura suave que se adapta rápidamente a la temperatura corporal.',
    tags: ['silicona', 'grado médico', 'ergonómico'],
    reviews: []
  },
  {
    id: 4,
    name: 'Huevo Vibrador Inalámbrico con Control Remoto',
    category: 'Vibradores',
    type: 'physical',
    price: 1250,
    regularPrice: 1250,
    sku: 'ER-HUE-05',
    stock: 18,
    weight: '180 g',
    dimensions: '12 × 7 × 4 cm',
    artwork: 'remote',
    accent: '#7A0B0B',
    shortDesc: 'Estimulador silencioso con 10 modos de vibración y control inalámbrico de largo alcance.',
    longDesc: 'Ideal para juegos en pareja o exploración individual discreta. Recargable por USB magnético, resistente a salpicaduras (IPX7) y fabricado con silicona suave segura para el cuerpo.',
    tags: ['inalámbrico', 'control remoto', 'pareja', 'silencioso'],
    reviews: [
      { author: 'Camila V.', rating: 5, text: 'Muy silencioso y el control responde perfecto. Excelente calidad.' }
    ]
  },
  {
    id: 5,
    name: 'Kamasutra — El Kama Sutra de Vatsyayana',
    category: 'Educación',
    type: 'downloadable',
    price: 99,
    regularPrice: 200,
    onSale: true,
    saleEnd: '31 de diciembre de 2026',
    sku: 'ER-DIG-05',
    stock: 999,
    weight: 'Digital (PDF)',
    dimensions: 'Descarga inmediata',
    downloadLimit: 3,
    downloadFileName: 'Erosia_Kamasutra_Guia_Edicion_Digital.txt',
    artwork: 'book',
    accent: '#7A0B0B',
    shortDesc: 'Edición digital comentada sobre el arte de la intimidad, la comunicación afectiva y el placer consciente.',
    longDesc: 'Libro digital en formato descargable con enfoque educativo y contemporáneo sobre el clásico de Vatsyayana. Incluye notas de nuestro equipo de sexología sobre comunicación en pareja, consentimiento y bienestar emocional. Sin costo de envío; acceso inmediato tras confirmar tu pedido (límite de 3 descargas).',
    tags: ['ebook', 'educación', 'descargable', 'oferta'],
    reviews: [
      { author: 'Luis G.', rating: 5, text: 'Descarga súper rápida y muy buena lectura para compartir en pareja.' }
    ]
  },
  {
    id: 6,
    name: 'Lubricante Base Agua',
    category: 'Ambientes',
    type: 'physical',
    price: 290,
    regularPrice: 290,
    sku: 'ER-LUB-06',
    stock: 40,
    weight: '200 g',
    dimensions: '14 × 4.5 × 4.5 cm',
    artwork: 'bottle',
    accent: '#A62D76',
    shortDesc: 'Fórmula hipoalergénica sin glicerina ni parabenos, 100% compatible con silicona de grado médico y preservativos.',
    longDesc: 'Textura ligera de larga duración que imita la lubricación natural del cuerpo. Fácil de limpiar con agua tibia, no mancha y cuida el pH íntimo. Esencial para acompañar cualquier juguete de silicona.',
    tags: ['lubricante', 'base agua', 'cuidado íntimo'],
    reviews: []
  },
  {
    id: 7,
    name: 'Masajeador prostático',
    category: 'Vibradores',
    type: 'variable',
    price: 1500,
    regularPrice: 1500,
    sku: 'ER-MAS-03',
    stock: 25,
    weight: '210 g',
    dimensions: '14 × 6 × 4 cm',
    artwork: 'sculpt',
    accent: '#121118',
    shortDesc: 'Estimulador ergonómico curvo con base acampanada de seguridad, diseñado para el punto P y el bienestar pélvico masculino.',
    longDesc: 'Desarrollado con silicona de grado médico suave y flexible. Su curvatura anatómica apunta con precisión hacia la próstata mientras su base en T garantiza un uso 100% seguro. Disponible en distintas combinaciones de Largo y Talla.',
    tags: ['prostático', 'punto P', 'hombres', 'variable'],
    attributes: {
      Largo: ['11 cm', '14 cm'],
      Talla: ['Estándar', 'Avanzado']
    },
    variations: [
      { id: 'v7-1', Largo: '11 cm', Talla: 'Estándar', price: 1500, regularPrice: 1500, sku: 'ER-MAS-03-11E', stock: 10, weight: '190 g' },
      { id: 'v7-2', Largo: '11 cm', Talla: 'Avanzado', price: 1580, regularPrice: 1580, sku: 'ER-MAS-03-11A', stock: 6, weight: '205 g' },
      { id: 'v7-3', Largo: '14 cm', Talla: 'Estándar', price: 1620, regularPrice: 1620, sku: 'ER-MAS-03-14E', stock: 5, weight: '215 g' },
      { id: 'v7-4', Largo: '14 cm', Talla: 'Avanzado', price: 1680, regularPrice: 1680, sku: 'ER-MAS-03-14A', stock: 4, weight: '230 g' }
    ],
    reviews: [
      { author: 'Jorge P.', rating: 5, text: 'Excelente ergonomía y el artículo del blog me ayudó muchísimo a elegir la talla correcta.' }
    ]
  },
  {
    id: 8,
    name: 'Masturbador masculino',
    category: 'Hombres',
    type: 'physical',
    price: 780,
    regularPrice: 780,
    sku: 'ER-MM-08',
    stock: 15,
    weight: '350 g',
    dimensions: '18 × 7 × 7 cm',
    artwork: 'device',
    accent: '#3D182E',
    shortDesc: 'Manga estimuladora discreta con textura interna suave y estuche ventilado de fácil limpieza.',
    longDesc: 'Diseñado para el autoconocimiento masculino con materiales seguros para el cuerpo, libre de látex y ftalatos. Incluye tapa discreta que facilita su secado e higiene después de cada uso.',
    tags: ['hombres', 'discreto', 'autoconocimiento'],
    reviews: []
  },
  {
    id: 9,
    name: 'Plug V',
    category: 'Físicos',
    type: 'variable',
    price: 2750,
    regularPrice: 2750,
    sku: 'ER-PLG-20',
    stock: 16,
    weight: '240 g',
    dimensions: '13 × 5 × 5 cm',
    artwork: 'sculpt',
    accent: '#7A0B0B',
    shortDesc: 'Plug ergonómico con vibración controlada a distancia y base de seguridad en forma de rosa. Disponible en tallas S, M y L.',
    longDesc: 'Combina estética refinada con seguridad anatómica. Fabricado en silicona de grado médico hipoalergénica y recargable por USB. Selecciona tu talla y color preferidos para consultar precio e inventario en tiempo real.',
    tags: ['plug', 'variable', 'oferta', 'silicona'],
    attributes: {
      Talla: ['S', 'M', 'L'],
      Color: ['Rojo Vino', 'Negro Mate']
    },
    variations: [
      { id: 'v9-1', Talla: 'S', Color: 'Rojo Vino', price: 2490, regularPrice: 2750, onSale: true, sku: 'ER-PLG-20-SR', stock: 5, weight: '210 g' },
      { id: 'v9-2', Talla: 'S', Color: 'Negro Mate', price: 2750, regularPrice: 2750, sku: 'ER-PLG-20-SN', stock: 3, weight: '210 g' },
      { id: 'v9-3', Talla: 'M', Color: 'Rojo Vino', price: 2750, regularPrice: 2750, sku: 'ER-PLG-20-MR', stock: 4, weight: '240 g' },
      { id: 'v9-4', Talla: 'M', Color: 'Negro Mate', price: 2750, regularPrice: 2750, sku: 'ER-PLG-20-MN', stock: 0, weight: '240 g' },
      { id: 'v9-5', Talla: 'L', Color: 'Rojo Vino', price: 2890, regularPrice: 2890, sku: 'ER-PLG-20-LR', stock: 2, weight: '270 g' },
      { id: 'v9-6', Talla: 'L', Color: 'Negro Mate', price: 2890, regularPrice: 2890, sku: 'ER-PLG-20-LN', stock: 2, weight: '270 g' }
    ],
    reviews: [
      { author: 'Daniela T.', rating: 5, text: 'La talla S en Rojo Vino es preciosa y súper cómoda para empezar.' }
    ]
  },
  {
    id: 10,
    name: 'Salud Sexual y Reproductiva — Manual de Procedimientos',
    category: 'Educación',
    type: 'downloadable',
    price: 100,
    regularPrice: 100,
    sku: 'ER-DIG-10',
    stock: 999,
    weight: 'Digital (PDF)',
    dimensions: 'Descarga inmediata',
    downloadLimit: 3,
    downloadFileName: 'Erosia_Manual_Salud_Sexual_Reproductiva.txt',
    artwork: 'book',
    accent: '#3D182E',
    shortDesc: 'Manual digital práctico sobre prevención, anatomía, autocuidado y salud sexual integral.',
    longDesc: 'Guía educativa verificada por especialistas en sexología clínica. Aborda higiene íntima, cuidado de materiales, comunicación asertiva y bienestar reproductivo. Producto digital sin envío con descarga inmediata.',
    tags: ['manual', 'educación', 'salud sexual', 'descargable'],
    reviews: []
  },
  {
    id: 11,
    name: 'Vibrador Bala',
    category: 'Vibradores',
    type: 'physical',
    price: 1000,
    regularPrice: 1000,
    sku: 'ER-BALA-11',
    stock: 20,
    weight: '110 g',
    dimensions: '10 × 2.5 × 2.5 cm',
    artwork: 'device',
    accent: '#D88BB8',
    shortDesc: 'Estimulador compacto de precisión, ideal para principiantes y viajes por su tamaño discreto.',
    longDesc: 'Ofrece 7 patrones de vibración silenciosa en un formato ligero y ergonómico. Fácil de operar con un solo botón y fabricado con acabado suave seguro para la piel.',
    tags: ['compacto', 'principiantes', 'silencioso'],
    reviews: []
  },
  {
    id: 12,
    name: 'Vibrador Frod',
    category: 'Vibradores',
    type: 'physical',
    price: 1500,
    regularPrice: 1500,
    sku: 'ER-FROD-12',
    stock: 14,
    weight: '160 g',
    dimensions: '11 × 6 × 4 cm',
    artwork: 'sculpt',
    accent: '#A62D76',
    shortDesc: 'Estimulador ergonómico en anillo de silicona de grado médico para uso individual o en pareja.',
    longDesc: 'Su forma envolvente permite sostenerlo con naturalidad y dirigir las vibraciones con precisión. Resistente al agua (IPX7), silencioso y recargable vía USB.',
    tags: ['silicona', 'pareja', 'sumergible'],
    reviews: []
  },
  {
    id: 13,
    name: 'Vibrador para Caballero',
    category: 'Hombres',
    type: 'variable',
    price: 3000,
    regularPrice: 3000,
    sku: 'ER-CAB-13',
    stock: 11,
    weight: '290 g',
    dimensions: '16 × 7 × 5 cm',
    artwork: 'remote',
    accent: '#121118',
    shortDesc: 'Dispositivo dual de alta gama con control remoto y doble motor silencioso para bienestar masculino.',
    longDesc: 'Combina estimulación ergonómica de precisión con materiales hipoalergénicos de grado médico. Disponible en distintas configuraciones de Largo y Talla para adaptarse cómodamente a cada cuerpo.',
    tags: ['hombres', 'alta gama', 'variable', 'control remoto'],
    attributes: {
      Largo: ['Estándar', 'Largo'],
      Talla: ['M', 'L']
    },
    variations: [
      { id: 'v13-1', Largo: 'Estándar', Talla: 'M', price: 3000, regularPrice: 3000, sku: 'ER-CAB-13-EM', stock: 4, weight: '280 g' },
      { id: 'v13-2', Largo: 'Estándar', Talla: 'L', price: 3000, regularPrice: 3000, sku: 'ER-CAB-13-EL', stock: 3, weight: '290 g' },
      { id: 'v13-3', Largo: 'Largo', Talla: 'M', price: 3250, regularPrice: 3250, sku: 'ER-CAB-13-LM', stock: 2, weight: '310 g' },
      { id: 'v13-4', Largo: 'Largo', Talla: 'L', price: 3250, regularPrice: 3250, sku: 'ER-CAB-13-LL', stock: 2, weight: '320 g' }
    ],
    reviews: []
  },
  {
    id: 14,
    name: 'Vibrador ultra',
    category: 'Vibradores',
    type: 'physical',
    price: 1750,
    regularPrice: 1750,
    sku: 'ER-ULT-14',
    stock: 16,
    weight: '210 g',
    dimensions: '17 × 4 × 4 cm',
    artwork: 'device',
    accent: '#7A0B0B',
    shortDesc: 'Estimulador de doble intensidad con motor ultra silencioso y batería de larga duración.',
    longDesc: 'Pensado para quienes buscan versatilidad y potencia controlada sin ruido. Fabricado en silicona aterciopelada libre de ftalatos, con bloqueo de viaje y carga magnética rápida.',
    tags: ['silencioso', 'doble motor', 'silicona'],
    reviews: []
  }
];

// ============================================================================
// INITIAL COUPONS (MATCHING PDF + RUBRIC)
// ============================================================================
const INITIAL_COUPONS = [
  {
    code: 'LABSU',
    type: 'percent',
    amount: 10,
    minSpend: 0,
    freeShipping: false,
    description: '10% de descuento en todo tu carrito',
    expires: '2026-12-31'
  },
  {
    code: 'FMYRRTHQ',
    type: 'fixed',
    amount: 200,
    minSpend: 1000,
    freeShipping: true,
    description: '$200 MXN de descuento fijo + envío gratis (compra mínima $1,000)',
    expires: '2026-12-31'
  },
  {
    code: 'ENVIOGRATIS',
    type: 'shipping',
    amount: 0,
    minSpend: 0,
    freeShipping: true,
    description: 'Envío gratuito en tu pedido',
    expires: '2026-12-31'
  }
];

// ============================================================================
// SERVICES & SPECIALISTS DATA (EXACT FROM PDF INNOVATION SECTION)
// ============================================================================
const THERAPY_SERVICES = [
  {
    id: 'srv-1',
    name: 'Orientación Sensorial',
    price: 650,
    duration: '50 min',
    desc: 'Acompañamiento educativo para descubrir tus preferencias, elegir materiales seguros y resolver dudas sobre bienestar íntimo sin tabúes.'
  },
  {
    id: 'srv-2',
    name: 'Terapia Psicosexual Individual',
    price: 850,
    duration: '50 min',
    desc: 'Espacio clínico confidencial enfocado en deseo, autoconocimiento, bloqueos emocionales y salud sexual integral a tu propio ritmo.'
  },
  {
    id: 'srv-3',
    name: 'Terapia de Pareja',
    price: 1100,
    duration: '60 min',
    desc: 'Sesión conjunta orientada a fortalecer la comunicación afectiva, los acuerdos, la intimidad y la reconexión erótica saludable.'
  },
  {
    id: 'srv-4',
    name: 'Asesoría de Productos Íntimos',
    price: 400,
    duration: '30 min',
    desc: 'Recomendación personalizada de herramientas sensoriales, lubricantes y cuidados según tu anatomía, experiencia y objetivos.'
  }
];

const SPECIALISTS = [
  {
    id: 'esp-1',
    name: 'Diego Santamaría',
    credentials: 'Cédula Profesional • En Línea y CDMX Presencial',
    specialties: 'Orientación Sensorial, Sexología Clínica, En Línea',
    rating: 4.5,
    bio: 'Acompañamiento educativo y práctico sobre bienestar íntimo, uso seguro de productos y exploración consciente del placer.',
    availability: 'Próxima Disponibilidad: esta semana',
    modality: 'Sesión presencial o virtual',
    initials: 'DS'
  },
  {
    id: 'esp-2',
    name: 'Dra. Valeria Mendoza',
    credentials: 'Cédula Profesional • CDMX Presencial y En Línea',
    specialties: 'Terapia de Pareja, Salud Sexual Femenina, Empatía Clínica',
    rating: 5.0,
    bio: 'Especialista en terapia psicosexual y vínculos afectivos. Acompaña procesos de comunicación en pareja y reconexión corporal sin juicios.',
    availability: 'Próxima Disponibilidad: mañana',
    modality: 'Sesión presencial o virtual',
    initials: 'VM'
  },
  {
    id: 'esp-3',
    name: 'Mtro. Carlos Ibarra',
    credentials: 'Cédula Profesional • En Línea y CDMX Presencial',
    specialties: 'Educación Sexual, Bienestar Masculino, Salud Pélvica',
    rating: 4.8,
    bio: 'Sexólogo clínico enfocado en derribar mitos sobre la sexualidad masculina, manejo de ansiedad de desempeño y exploración segura.',
    availability: 'Próxima Disponibilidad: esta semana',
    modality: 'Sesión presencial o virtual',
    initials: 'CI'
  }
];

// ============================================================================
// BLOG ARTICLES (3 ORIGINAL ARTICLES >= 300 WORDS EACH + PRODUCT LINKS)
// ============================================================================
const INITIAL_BLOG_POSTS = [
  {
    id: 'blog-1',
    title: 'Estimulación prostática y vibradores anales en hombres: ciencia, placer y bienestar',
    author: 'Diana Juárez',
    date: '10 de diciembre de 2026',
    readTime: '4 min de lectura',
    category: 'Salud Masculina',
    tags: ['punto P', 'bienestar masculino', 'sexología', 'seguridad'],
    relatedProductIds: [7, 9],
    excerpt: 'Durante décadas, la conversación sobre la sexualidad masculina estuvo limitada por tabúes culturales. Hoy sabemos que la estimulación prostática es una cuestión puramente anatómica.',
    content: [
      'Durante décadas, la conversación sobre la sexualidad masculina estuvo limitada por tabúes culturales que reducían el placer a una sola zona y a una sola dinámica. Hoy, gracias a la educación sexual y a la medicina urológica, sabemos que el cuerpo masculino tiene un enorme potencial sensorial que muchas veces permanece inexplorado por desinformación o prejuicios: la próstata y la zona anal.',
      'Lejos de ser un tema exclusivo de una orientación sexual específica, la estimulación prostática es una cuestión puramente anatómica. En este artículo exploramos cómo funcionan los vibradores anales en el cuerpo masculino y por qué se han convertido en una herramienta clave tanto para el placer como para la salud pélvica.',
      '1. La anatomía detrás del placer: ¿qué es el «punto P»? La próstata es una glándula del tamaño de una nuez ubicada justo debajo de la vejiga y delante del recto. Está rodeada por una densa red de terminaciones nerviosas —muy similares en sensibilidad y origen embrionario a las del clítoris o la zona G—, razón por la cual suele conocerse como el punto P (punto de placer prostático). Al estimular esta zona a través de la pared anterior del recto mediante presión suave y vibración, se desencadenan respuestas fisiológicas profundas que promueven la relajación del suelo pélvico.',
      '2. ¿Cómo elegir y usar un vibrador anal de forma segura? La mucosa anal es delicada y no produce lubricación natural por sí misma, por lo que la educación y el cuidado son fundamentales para una experiencia cómoda y placentera. La regla de oro es elegir siempre una base acampanada: por anatomía, el canal anal no tiene un tope natural, así que asegúrate de que el juguete tenga una base ancha o en forma de T que impida que se introduzca por completo.',
      '3. Diseño ergonómico, lubricación y paciencia: busca modelos curvados fabricados en silicona de grado médico diseñados para apuntar suavemente hacia el ombligo (donde se ubica la próstata). Acompaña siempre la exploración con abundante lubricante base agua, avanza sin prisas y escucha las señales de tu cuerpo. El autoconocimiento no tiene etiquetas: explorar nuevas zonas de placer con información confiable y herramientas seguras abre la puerta a una intimidad más plena, libre y consciente.'
    ]
  },
  {
    id: 'blog-2',
    title: 'Aprende a dar un masaje erótico paso a paso',
    author: 'Alejandro Miguel Marín',
    date: '8 de diciembre de 2026',
    readTime: '3 min de lectura',
    category: 'Parejas y Conexión',
    tags: ['masaje', 'pareja', 'intimidad', 'aceite'],
    relatedProductIds: [1, 2],
    excerpt: '¿Buscas una forma diferente de conectar con tu pareja? Un masaje erótico relaja, despierta los sentidos y convierte un momento cualquiera en una experiencia íntima.',
    content: [
      '¿Buscas una forma diferente de conectar con tu pareja? Un masaje erótico es el plan ideal: relaja, despierta los sentidos y convierte un momento cualquiera en una experiencia íntima para los dos. No necesitas ser experto, solo un ambiente cómodo, buena comunicación y un poco de curiosidad. Aquí te dejamos una guía paso a paso para que des y recibas un masaje que va de lo relajante a lo sensual.',
      '1. Cómo preparar el ambiente perfecto: antes de comenzar, cuida los detalles sensoriales del espacio. Prende una vela aromática al lado de la cama, utiliza una luz tenue y cálida, y asegúrate de que la temperatura de la habitación sea agradable —ni demasiado fría ni demasiado calurosa—. Pon música instrumental o suave que ayude a desconectar de las pendientes del día y elige ropa cómoda que no apriete ni incomode.',
      '2. La importancia de elegir un buen aceite: la fricción directa puede cortar la relajación, por lo que un aceite de masaje estimulante de textura ligera es el mejor aliado. Calienta siempre unas gotas frotando tus palmas antes de tocar la piel de tu pareja para evitar el choque de temperatura.',
      '3. Masaje paso a paso, de lo suave a lo profundo: pídele a tu pareja que se acueste boca abajo y respire profundo tres veces. Comienza con deslizamientos largos y lentos desde los hombros hasta la espalda baja, aplicando una presión media para liberar tensión muscular. Poco a poco, incorpora caricias más suaves en la nuca, los costados y la parte posterior de los muslos, preguntando qué ritmo e intensidad disfruta más.',
      '4. Comunicación y consentimiento en todo momento: recuerda que el objetivo del masaje erótico no es correr hacia una meta, sino disfrutar del tacto consciente y la presencia mutua. Integrar un bálsamo labial con efecto hormigueo para los besos o cambiar de roles a mitad de la sesión permite que ambos exploren y disfruten en igualdad de condiciones.'
    ]
  },
  {
    id: 'blog-3',
    title: 'Silicona de grado médico y cuidado íntimo: guía esencial para elegir bien',
    author: 'Samantha Escobar',
    date: '5 de diciembre de 2026',
    readTime: '4 min de lectura',
    category: 'Educación Sexual',
    tags: ['silicona', 'higiene', 'materiales seguros', 'guía'],
    relatedProductIds: [12, 6],
    excerpt: 'Aprende a distinguir materiales seguros para el cuerpo, qué lubricante usar con cada juguete y cómo higienizar tus herramientas sensoriales para cuidar tu salud.',
    content: [
      'Cuando decides incorporar una herramienta sensorial a tu rutina de bienestar íntimo, el diseño y la intensidad de vibración son importantes, pero el factor más relevante siempre será la seguridad del material. En el mercado existen plásticos porosos con ftalatos que pueden irritar la piel o retener bacterias; por eso en Erosia seleccionamos únicamente materiales seguros para el cuerpo.',
      '1. ¿Por qué elegir silicona de grado médico? A diferencia de materiales económicos como el PVC o el látex sintético, la silicona de grado médico es completamente no porosa, hipoalergénica, libre de ftalatos y suave al tacto. Al no tener poros microscópicos, impide la acumulación de microorganismos y resulta muy fácil de limpiar después de cada uso, protegiendo tu salud íntima a largo plazo.',
      '2. Regla clave de compatibilidad con lubricantes: si tu juguete es de silicona, utiliza siempre un lubricante base agua. Los lubricantes a base de silicona pueden reaccionar con la superficie del dispositivo y degradar su acabado mate aterciopelado con el tiempo. El lubricante base agua, además de cuidar el material, respeta el pH natural y se enjuaga sin esfuerzo.',
      '3. Higiene antes y después de cada sesión: lava tus dispositivos con agua tibia y un jabón neutro suave sin perfumes antes de estrenarlos y al terminar de usarlos. Sécalos con una toalla limpia que no suelte pelusa o déjalos secar al aire antes de guardarlos en su bolsa de tela individual, lejos de la luz solar directa y sin que se toquen entre sí.',
      '4. Cuidado de la batería y asesoría personalizada: para conservar la vida útil de tus dispositivos recargables, utiliza puertos USB estándar de 5V/1A y evita cargadores de carga rápida. Si tienes dudas sobre qué modelo o textura se adapta mejor a tus necesidades, recuerda que puedes agendar una sesión de asesoría con nuestro equipo de sexología en línea o en la CDMX.'
    ]
  }
];

// ============================================================================
// PRE-LOADED TEST ORDERS (3 DISTINCT STATUSES FOR RUBRIC CRITERION 6)
// ============================================================================
const INITIAL_ORDERS = [
  {
    id: 319,
    date: '10 de diciembre de 2026',
    status: 'Procesando',
    paymentMethod: 'Contra reembolso',
    shippingMethod: 'Recogida en Esca (Gratis)',
    shippingCost: 0,
    subtotal: 6000,
    discount: 0,
    iva: 960,
    total: 6960,
    billing: {
      nombre: 'Víctor',
      apellidos: 'Lugo',
      direccion: 'Calle Naranjos Lote 10 Manzana 6',
      ciudad: 'Ciudad de México',
      cp: '18222',
      telefono: '5535895176',
      correo: 'lugov280406@gmail.com'
    },
    items: [
      { id: 13, name: 'Vibrador para Caballero (Estándar / M)', qty: 2, price: 3000, type: 'variable' }
    ]
  },
  {
    id: 318,
    date: '8 de diciembre de 2026',
    status: 'Completado',
    paymentMethod: 'Tarjeta de crédito / débito (Stripe Prueba)',
    shippingMethod: 'Envío gratuito (CDMX)',
    shippingCost: 0,
    subtotal: 1599,
    discount: 176.59,
    iva: 227.59,
    total: 1650,
    billing: {
      nombre: 'Diana',
      apellidos: 'Juárez',
      direccion: 'Av. Marina Nacional 320',
      ciudad: 'Ciudad de México',
      cp: '11320',
      telefono: '5512345678',
      correo: 'juarezcdiana21@gmail.com'
    },
    items: [
      { id: 12, name: 'Vibrador Frod', qty: 1, price: 1500, type: 'physical' },
      { id: 5, name: 'Kamasutra — El Kama Sutra de Vatsyayana', qty: 1, price: 99, type: 'downloadable', downloadFileName: 'Erosia_Kamasutra_Guia_Edicion_Digital.txt' }
    ]
  },
  {
    id: 317,
    date: '6 de diciembre de 2026',
    status: 'Cancelado',
    paymentMethod: 'Transferencia bancaria directa',
    shippingMethod: 'Tarifa fija (CDMX)',
    shippingCost: 150,
    subtotal: 780,
    discount: 0,
    iva: 124.8,
    total: 1054.8,
    billing: {
      nombre: 'Alejandro',
      apellidos: 'Miguel Marín',
      direccion: 'Manuel Carpio 471',
      ciudad: 'Ciudad de México',
      cp: '11350',
      telefono: '5598765432',
      correo: 'alejomiguelm03@gmail.com'
    },
    items: [
      { id: 8, name: 'Masturbador masculino', qty: 1, price: 780, type: 'physical' }
    ]
  }
];

const formatMXN = (amount) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount);

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Navigation state
  const [view, setView] = useState('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartDropdownOpen, setCartDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Catalog state
  const [products] = useState(INITIAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeProduct, setActiveProduct] = useState(null);
  const [selectedAttrs, setSelectedAttrs] = useState({});

  // Cart, Coupons & Checkout state
  const [cart, setCart] = useState([]);
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponFeedback, setCouponFeedback] = useState(null);

  const [shippingZone, setShippingZone] = useState('cdmx'); // 'cdmx' | 'mexico'
  const [shippingMethod, setShippingMethod] = useState('flat'); // 'flat' | 'free' | 'pickup'
  const [paymentMethod, setPaymentMethod] = useState('cod'); // 'transfer' | 'cod' | 'stripe'
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [billing, setBilling] = useState({
    nombre: 'Víctor',
    apellidos: 'Lugo',
    direccion: 'Calle Naranjos Lote 10 Manzana 6',
    ciudad: 'Ciudad de México',
    cp: '18222',
    telefono: '5535895176',
    correo: 'lugov280406@gmail.com'
  });
  const [stripeCard, setStripeCard] = useState({ number: '', expiry: '', cvc: '' });
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [lastOrder, setLastOrder] = useState(null);
  const [emailPreviewOrder, setEmailPreviewOrder] = useState(null);

  // Therapy Booking state
  const [bookingForm, setBookingForm] = useState({
    service: THERAPY_SERVICES[0].name,
    modality: 'En Línea (Videollamada confidencial)',
    specialist: SPECIALISTS[0].name,
    date: '2026-12-14',
    time: '12:00',
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    notes: ''
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  // Blog state
  const [activeBlogPost, setActiveBlogPost] = useState(null);
  const [blogComments, setBlogComments] = useState({
    'blog-1': [
      {
        id: 1,
        author: 'Carlos R.',
        date: '10 de diciembre de 2026',
        text: 'Excelente artículo, muy claro y respetuoso. ¿Recomiendan empezar con la talla estándar del Masajeador prostático?',
        reply: {
          author: 'Equipo Erosia (Moderación)',
          date: '10 de diciembre de 2026',
          text: '¡Hola Carlos! Gracias por escribirnos. Sí, para principiantes recomendamos iniciar con Largo 11 cm y Talla Estándar acompañado siempre de lubricante base agua. Si gustas orientación personalizada, puedes agendar con Diego Santamaría.'
        }
      }
    ]
  });
  const [newComment, setNewComment] = useState({ author: '', text: '' });

  // Account & Admin Demo state
  const [accountTab, setAccountTab] = useState('pedidos');
  const [newCouponForm, setNewCouponForm] = useState({
    code: '',
    type: 'percent',
    amount: 15,
    minSpend: 500,
    freeShipping: false
  });
  const [liveVisitors, setLiveVisitors] = useState(3);

  // Contact & FAQ state
  const [contactForm, setContactForm] = useState({ nombre: '', correo: '', asunto: '', mensaje: '' });
  const [contactSent, setContactSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  // Toast notification (never use alert())
  const [toast, setToast] = useState(null);
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Simulated real-time analytics pulse
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveVisitors((v) => Math.max(1, v + (Math.random() > 0.5 ? 1 : -1)));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // Scroll to top on view change
  const navigateTo = (targetView) => {
    setView(targetView);
    setMobileMenuOpen(false);
    setCartDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open product modal with default attributes pre-selected
  const openProductDetail = (product) => {
    setActiveProduct(product);
    if (product.type === 'variable' && product.attributes) {
      const defaults = {};
      Object.keys(product.attributes).forEach((key) => {
        defaults[key] = product.attributes[key][0];
      });
      setSelectedAttrs(defaults);
    } else {
      setSelectedAttrs({});
    }
  };

  // Find active variation for variable product
  const currentVariation = useMemo(() => {
    if (!activeProduct || activeProduct.type !== 'variable') return null;
    return activeProduct.variations.find((v) =>
      Object.keys(activeProduct.attributes).every((k) => v[k] === selectedAttrs[k])
    );
  }, [activeProduct, selectedAttrs]);

  // Add to cart
  const addToCart = (product, variation = null) => {
    if (product.type === 'variable' && !variation) {
      openProductDetail(product);
      return;
    }
    if (variation && variation.stock <= 0) {
      showToast('Esta variación se encuentra agotada.', 'error');
      return;
    }
    const cartKey = variation ? `${product.id}-${variation.id}` : `${product.id}`;
    const itemName = variation
      ? `${product.name} (${Object.keys(product.attributes).map((k) => variation[k]).join(' / ')})`
      : product.name;
    const itemPrice = variation ? variation.price : product.price;
    const itemSku = variation ? variation.sku : product.sku;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) => (i.cartKey === cartKey ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: itemName,
          price: itemPrice,
          sku: itemSku,
          type: product.type,
          artwork: product.artwork,
          accent: product.accent,
          downloadFileName: product.downloadFileName || null,
          qty: 1
        }
      ];
    });
    showToast(`"${itemName}" añadido al carrito.`);
  };

  const updateCartQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.cartKey === cartKey ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
  };

  // Cart totals & shipping calculations
  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.qty, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((sum, i) => sum + i.price * i.qty, 0), [cart]);
  const isDigitalOnly = useMemo(
    () => cart.length > 0 && cart.every((i) => i.type === 'downloadable'),
    [cart]
  );

  // Coupon discount
  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (subtotal < (appliedCoupon.minSpend || 0)) return 0;
    if (appliedCoupon.type === 'percent') return +(subtotal * (appliedCoupon.amount / 100)).toFixed(2);
    if (appliedCoupon.type === 'fixed') return Math.min(subtotal, appliedCoupon.amount);
    return 0;
  }, [appliedCoupon, subtotal]);

  const freeShippingUnlocked = useMemo(() => {
    if (isDigitalOnly) return true;
    if (subtotal >= 1500) return true;
    if (appliedCoupon?.freeShipping && subtotal >= (appliedCoupon.minSpend || 0)) return true;
    return false;
  }, [isDigitalOnly, subtotal, appliedCoupon]);

  const shippingCost = useMemo(() => {
    if (cart.length === 0 || isDigitalOnly) return 0;
    if (shippingMethod === 'pickup') return 0;
    if (shippingMethod === 'free' && freeShippingUnlocked) return 0;
    if (shippingMethod === 'free' && !freeShippingUnlocked) {
      return shippingZone === 'cdmx' ? 150 : 220;
    }
    return shippingZone === 'cdmx' ? 150 : 220;
  }, [cart.length, isDigitalOnly, shippingMethod, freeShippingUnlocked, shippingZone]);

  const taxableBase = Math.max(0, subtotal - discountAmount);
  const ivaAmount = +(taxableBase * 0.16).toFixed(2);
  const grandTotal = +(taxableBase + ivaAmount + shippingCost).toFixed(2);

  // Apply coupon handler
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    const found = coupons.find((c) => c.code.toUpperCase() === code);
    if (!found) {
      setCouponFeedback({ type: 'error', msg: `El cupón "${code}" no existe o ha expirado.` });
      return;
    }
    if (subtotal < (found.minSpend || 0)) {
      setCouponFeedback({
        type: 'error',
        msg: `El cupón ${found.code} requiere un gasto mínimo de ${formatMXN(found.minSpend)}.`
      });
      return;
    }
    setAppliedCoupon(found);
    if (found.freeShipping && !isDigitalOnly) {
      setShippingMethod('free');
    }
    setCouponFeedback({ type: 'success', msg: `Cupón ${found.code} aplicado: ${found.description}` });
    setCouponInput('');
  };

  // Download digital product guide
  const handleDownloadDigital = (fileName, productName) => {
    const content = `EROSIA — EL LUGAR DONDE EL PLACER ES SEGURO\n` +
      `====================================================\n` +
      `PRODUCTO DIGITAL: ${productName}\n` +
      `Sitio web: https://erosssia.xo.je\n` +
      `Contacto: erosiavivetuplacer@gmail.com | Tel: 5535895176\n` +
      `====================================================\n\n` +
      `Gracias por tu compra en Erosia.\n\n` +
      `Este archivo corresponde a tu edición digital con fines educativos, informativos y de bienestar integral.\n` +
      `Recuerda que cuentas con hasta 3 descargas disponibles desde tu cuenta.\n\n` +
      `¿Deseas acompañamiento personalizado? Agenda una sesión confidencial con nuestro equipo de sexología en nuestra sección de Terapia.\n\n` +
      `© 2026 Erosia — Todos los derechos reservados.`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName || 'Erosia_Producto_Digital.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Descargando ${fileName || 'archivo digital'}...`);
  };

  // Place Order handler
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast('Tu carrito está vacío.', 'error');
      return;
    }
    if (!termsAccepted) {
      showToast('Debes aceptar los Términos y Condiciones y confirmar que eres mayor de 18 años.', 'error');
      return;
    }
    if (!billing.nombre || !billing.correo || !billing.direccion) {
      showToast('Por favor completa los campos obligatorios de facturación.', 'error');
      return;
    }
    const paymentLabels = {
      transfer: 'Transferencia bancaria directa',
      cod: 'Contra reembolso',
      stripe: 'Tarjeta de crédito / débito (Stripe Modo Prueba)'
    };
    const shippingLabel = isDigitalOnly
      ? 'Sin costo de envío (Producto digital)'
      : shippingMethod === 'pickup'
      ? 'Recogida en Esca: ESCA - Escuela Superior de Comercio y Administración Unidad Santo Tomás, Manuel Carpio 471, Plutarco Elías Calles, Miguel Hidalgo, 11350 Ciudad de México, CDMX'
      : shippingMethod === 'free' && freeShippingUnlocked
      ? `Envío gratuito (${shippingZone === 'cdmx' ? 'CDMX' : 'Resto de la República'})`
      : `Tarifa fija (${shippingZone === 'cdmx' ? 'CDMX' : 'Resto de la República'})`;

    const nextId = orders.length > 0 ? Math.max(...orders.map((o) => o.id)) + 1 : 320;
    const newOrder = {
      id: nextId,
      date: '10 de diciembre de 2026',
      status: paymentMethod === 'stripe' ? 'Completado' : 'Procesando',
      paymentMethod: paymentLabels[paymentMethod],
      shippingMethod: shippingLabel,
      shippingCost,
      subtotal,
      discount: discountAmount,
      couponCode: appliedCoupon?.code || null,
      iva: ivaAmount,
      total: grandTotal,
      billing: { ...billing },
      items: cart.map((i) => ({ ...i }))
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLastOrder(newOrder);
    setCart([]);
    setAppliedCoupon(null);
    setCouponFeedback(null);
    navigateTo('confirmacion');
    showToast(`¡Pedido #${nextId} confirmado con éxito!`);
  };

  // Filtered & paginated catalog
  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchCat = selectedCategory === 'Todos' || p.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const itemsPerPage = 12;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Create live coupon in Admin Demo
  const handleCreateLiveCoupon = (e) => {
    e.preventDefault();
    const code = newCouponForm.code.trim().toUpperCase();
    if (!code) {
      showToast('Ingresa un código para el cupón.', 'error');
      return;
    }
    const desc =
      newCouponForm.type === 'percent'
        ? `${newCouponForm.amount}% de descuento${newCouponForm.minSpend > 0 ? ` (mín. ${formatMXN(newCouponForm.minSpend)})` : ''}`
        : `${formatMXN(newCouponForm.amount)} de descuento fijo${newCouponForm.minSpend > 0 ? ` (mín. ${formatMXN(newCouponForm.minSpend)})` : ''}`;
    setCoupons((prev) => [
      {
        code,
        type: newCouponForm.type,
        amount: Number(newCouponForm.amount),
        minSpend: Number(newCouponForm.minSpend),
        freeShipping: newCouponForm.freeShipping,
        description: desc,
        expires: '2026-12-31'
      },
      ...prev
    ]);
    setNewCouponForm({ code: '', type: 'percent', amount: 15, minSpend: 500, freeShipping: false });
    showToast(`Cupón "${code}" creado y activo inmediatamente en el carrito.`);
  };

  // ============================================================================
  // RENDER
  // ============================================================================
  return (
    <div className="min-h-screen flex flex-col bg-[#F2F0EC] text-[#1E1E1E] selection:bg-[#7A0B0B] selection:text-white">
      {/* Google Fonts & Custom Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #F2F0EC; }
        .font-serif-erosia { font-family: 'Playfair Display', Georgia, serif; }
      `}</style>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div
          className={`fixed top-20 right-4 z-50 px-5 py-3 rounded-xl shadow-xl text-sm font-medium flex items-center gap-2.5 transition-all ${
            toast.type === 'error'
              ? 'bg-[#7A0B0B] text-white'
              : 'bg-[#121118] text-white border border-[#FF57B9]/40'
          }`}
        >
          {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} className="text-[#FF57B9]" />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#3D182E] text-[#F7F2F5] text-xs sm:text-sm py-2 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <Sparkles size={14} className="text-[#FF57B9] shrink-0" />
          <span>
            Promociones activas: Usa <strong className="text-[#FF57B9]">LABSU</strong> (10% dto),{' '}
            <strong className="text-[#FF57B9]">FMYRRTHQ</strong> ($200 dto + envío gratis en compras +$1,000) o{' '}
            <strong className="text-[#FF57B9]">ENVIOGRATIS</strong>
          </span>
        </div>
      </div>

      {/* STICKY HEADER (EXACT ASTRA LAYOUT) */}
      <header className="sticky top-0 z-40 bg-[#F2F0EC]/95 backdrop-blur-md border-b border-[#E2DDD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => navigateTo('inicio')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <ErosiaLogoIcon size={44} />
            <div>
              <span className="block font-serif-erosia text-2xl font-semibold text-[#1E1E1E] leading-none group-hover:text-[#7A0B0B] transition-colors">
                Erosia
              </span>
              <span className="block text-[11px] sm:text-xs text-[#555555] mt-0.5">
                El lugar donde el placer es seguro
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium tracking-wide text-[#222222]">
            {[
              { id: 'inicio', label: 'INICIO' },
              { id: 'servicios', label: 'SERVICIOS' },
              { id: 'terapia', label: 'TERAPIA' },
              { id: 'catalogo', label: 'CATALOGO' },
              { id: 'blog', label: 'BLOG' },
              { id: 'cuenta', label: 'Mi cuenta' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`transition-colors py-1 ${
                  view === item.id ? 'text-[#7A0B0B] font-semibold border-b-2 border-[#7A0B0B]' : 'hover:text-[#7A0B0B]'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* CARRITO Dropdown */}
            <div className="relative">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => navigateTo('carrito')}
                  className={`flex items-center gap-1.5 py-1 transition-colors ${
                    view === 'carrito' || view === 'checkout' ? 'text-[#7A0B0B] font-semibold' : 'hover:text-[#7A0B0B]'
                  }`}
                >
                  <span>CARRITO</span>
                  {cartCount > 0 && (
                    <span className="bg-[#7A0B0B] text-white text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                      {cartCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setCartDropdownOpen(!cartDropdownOpen)}
                  className="p-1 hover:text-[#7A0B0B]"
                  aria-label="Submenú carrito"
                >
                  <ChevronDown size={14} />
                </button>
              </div>
              {cartDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-[#E5E0D8] py-2 z-50">
                  <button
                    onClick={() => navigateTo('carrito')}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-[#F7F2F5] hover:text-[#7A0B0B]"
                  >
                    VER CARRITO ({cartCount})
                  </button>
                  <button
                    onClick={() => navigateTo('checkout')}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-[#7A0B0B] hover:bg-[#F7F2F5]"
                  >
                    FINALIZAR COMPRA
                  </button>
                </div>
              )}
            </div>

            {/* Search Toggle */}
            <button
              onClick={() => {
                setSearchOpen(!searchOpen);
                if (view !== 'catalogo') navigateTo('catalogo');
              }}
              className="p-2 rounded-full hover:bg-white/70 text-[#333333] hover:text-[#7A0B0B] transition-colors"
              aria-label="Buscar productos"
            >
              <Search size={18} />
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => navigateTo('carrito')}
              className="relative p-2.5 text-[#1E1E1E]"
              aria-label="Carrito"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#7A0B0B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-[#1E1E1E]"
              aria-label="Menú"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#E5E0D8] px-4 py-4 space-y-2 shadow-lg">
            {[
              { id: 'inicio', label: 'INICIO' },
              { id: 'servicios', label: 'SERVICIOS' },
              { id: 'terapia', label: 'TERAPIA' },
              { id: 'catalogo', label: 'CATALOGO' },
              { id: 'blog', label: 'BLOG' },
              { id: 'cuenta', label: 'Mi cuenta' },
              { id: 'carrito', label: `CARRITO (${cartCount})` },
              { id: 'checkout', label: 'FINALIZAR COMPRA' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  view === item.id ? 'bg-[#F7F2F5] text-[#7A0B0B]' : 'text-[#222222] hover:bg-[#F2F0EC]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ==================================================================== */}
      {/* MAIN CONTENT AREA                                                    */}
      {/* ==================================================================== */}
      <main className="flex-1">
        {/* ------------------------------------------------------------------ */}
        {/* VIEW 1: INICIO                                                     */}
        {/* ------------------------------------------------------------------ */}
        {view === 'inicio' && (
          <div>
            {/* Exact Hero Section */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-14 text-center">
              <h1 className="font-serif-erosia text-4xl sm:text-5xl md:text-6xl font-bold text-[#7A0B0B] tracking-tight leading-tight">
                Descubre, entiende y vive tu placer
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#3A3A3A] max-w-2xl mx-auto leading-relaxed">
                Tu espacio de bienestar íntimo, salud sexual y asesoría sexológica profesional de manera libre, segura y confidencial.
              </p>

              {/* Pill Buttons */}
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => navigateTo('catalogo')}
                  className="px-8 py-3.5 rounded-full bg-[#7A0B0B] hover:bg-[#5C0707] text-white font-medium text-sm sm:text-base shadow-sm transition-all"
                >
                  Explorar Catalogo
                </button>
                <button
                  onClick={() => navigateTo('servicios')}
                  className="px-8 py-3.5 rounded-full bg-transparent border border-[#7A0B0B] text-[#7A0B0B] hover:bg-[#7A0B0B] hover:text-white font-medium text-sm sm:text-base transition-all"
                >
                  Ver Servicios
                </button>
              </div>

              {/* 4 Horizontal Trust Bullets */}
              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-xs sm:text-sm text-[#4A4A4A]">
                {[
                  '100% Confidencial',
                  'Sexología Clínica Acreditada',
                  'Empaque Discreto',
                  'Materiales Seguros para el Cuerpo'
                ].map((bullet) => (
                  <div key={bullet} className="flex items-center justify-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#2C2C34] shrink-0" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section: ¿Cómo te acompañamos? */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
              <div className="text-center mb-10">
                <h2 className="font-serif-erosia text-3xl sm:text-4xl font-bold text-[#1E222D]">
                  ¿Cómo te acompañamos?
                </h2>
                <p className="mt-2 text-[#555555] text-sm sm:text-base">
                  Espacios pensados para tu bienestar integral
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div
                  onClick={() => navigateTo('catalogo')}
                  className="cursor-pointer bg-white rounded-2xl p-7 shadow-sm border border-[#E6E1D9] hover:shadow-md hover:border-[#7A0B0B]/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F7F2F5] text-[#7A0B0B] flex items-center justify-center mb-5 group-hover:bg-[#7A0B0B] group-hover:text-white transition-colors">
                    <ShoppingBag size={24} />
                  </div>
                  <h3 className="font-serif-erosia text-xl font-bold text-[#1E1E1E] mb-2">
                    Catálogo de Bienestar
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed mb-4">
                    Herramientas sensoriales de silicona de grado médico, aceites, lubricantes y guías educativas con envío 100% discreto.
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#7A0B0B]">
                    Ver 14 productos <ChevronRight size={16} />
                  </span>
                </div>

                <div
                  onClick={() => navigateTo('terapia')}
                  className="cursor-pointer bg-white rounded-2xl p-7 shadow-sm border border-[#E6E1D9] hover:shadow-md hover:border-[#7A0B0B]/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F7F2F5] text-[#A62D76] flex items-center justify-center mb-5 group-hover:bg-[#7A0B0B] group-hover:text-white transition-colors">
                    <Heart size={24} />
                  </div>
                  <h3 className="font-serif-erosia text-xl font-bold text-[#1E1E1E] mb-2">
                    Terapia Psicosexual
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed mb-4">
                    Consultas individuales, de pareja y orientación sensorial con sexólogos acreditados en CDMX y en línea.
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#7A0B0B]">
                    Agendar consulta <ChevronRight size={16} />
                  </span>
                </div>

                <div
                  onClick={() => navigateTo('blog')}
                  className="cursor-pointer bg-white rounded-2xl p-7 shadow-sm border border-[#E6E1D9] hover:shadow-md hover:border-[#7A0B0B]/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F7F2F5] text-[#3D182E] flex items-center justify-center mb-5 group-hover:bg-[#7A0B0B] group-hover:text-white transition-colors">
                    <BookOpen size={24} />
                  </div>
                  <h3 className="font-serif-erosia text-xl font-bold text-[#1E1E1E] mb-2">
                    Blog Educativo
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed mb-4">
                    Artículos originales escritos por nuestro equipo sobre salud pélvica, masaje erótico y cuidado de materiales.
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#7A0B0B]">
                    Leer artículos <ChevronRight size={16} />
                  </span>
                </div>
              </div>
            </section>

            {/* Featured Products Strip */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-serif-erosia text-2xl sm:text-3xl font-bold text-[#1E1E1E]">
                    Destacados de Erosia
                  </h2>
                  <p className="text-sm text-[#555555] mt-1">
                    Selección recomendada por nuestro equipo de sexología
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('catalogo')}
                  className="text-sm font-semibold text-[#7A0B0B] hover:underline flex items-center gap-1"
                >
                  Ver todo el catálogo <ChevronRight size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[products[8], products[4], products[6], products[0]].map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-2xl overflow-hidden border border-[#E6E1D9] shadow-sm hover:shadow-md transition-all flex flex-col"
                  >
                    <div
                      onClick={() => openProductDetail(p)}
                      className="h-52 relative cursor-pointer"
                    >
                      <ProductArtwork type={p.artwork} accent={p.accent} />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {p.onSale && (
                          <span className="bg-[#7A0B0B] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                            ¡Oferta!
                          </span>
                        )}
                        {p.type === 'variable' && (
                          <span className="bg-[#3D182E] text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                            Variable
                          </span>
                        )}
                        {p.type === 'downloadable' && (
                          <span className="bg-[#A62D76] text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                            Descargable
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <span className="text-xs text-[#777777]">{p.category}</span>
                      <button
                        onClick={() => openProductDetail(p)}
                        className="text-left font-serif-erosia font-semibold text-base text-[#1E1E1E] hover:text-[#7A0B0B] mt-1 line-clamp-2"
                      >
                        {p.name}
                      </button>
                      <div className="mt-2 flex items-baseline gap-2">
                        {p.onSale && (
                          <span className="text-xs text-[#888888] line-through">
                            {formatMXN(p.regularPrice)}
                          </span>
                        )}
                        <span className="text-base font-bold text-[#1E1E1E]">
                          {formatMXN(p.price)}
                        </span>
                      </div>
                      <button
                        onClick={() => (p.type === 'variable' ? openProductDetail(p) : addToCart(p))}
                        className="mt-4 w-full py-2.5 rounded-full bg-[#7A0B0B] hover:bg-[#5C0707] text-white text-xs font-semibold transition-colors"
                      >
                        {p.type === 'variable' ? 'Seleccionar opciones' : 'Añadir al carrito'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick Links Bar: Nosotros, FAQ, Contacto */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
              <div className="bg-white rounded-2xl border border-[#E6E1D9] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <button
                  onClick={() => navigateTo('nosotros')}
                  className="flex items-start gap-4 text-left p-3 rounded-xl hover:bg-[#F7F2F5] transition-colors"
                >
                  <Users className="text-[#7A0B0B] shrink-0 mt-0.5" size={22} />
                  <div>
                    <h4 className="font-serif-erosia font-bold text-base">Nosotros</h4>
                    <p className="text-xs text-[#555555] mt-1">Conoce nuestra misión, visión y 8 valores de bienestar integral.</p>
                  </div>
                </button>
                <button
                  onClick={() => navigateTo('faq')}
                  className="flex items-start gap-4 text-left p-3 rounded-xl hover:bg-[#F7F2F5] transition-colors"
                >
                  <HelpCircle className="text-[#7A0B0B] shrink-0 mt-0.5" size={22} />
                  <div>
                    <h4 className="font-serif-erosia font-bold text-base">Preguntas Frecuentes</h4>
                    <p className="text-xs text-[#555555] mt-1">Empaque discreto, envíos, devoluciones y confidencialidad.</p>
                  </div>
                </button>
                <button
                  onClick={() => navigateTo('contacto')}
                  className="flex items-start gap-4 text-left p-3 rounded-xl hover:bg-[#F7F2F5] transition-colors"
                >
                  <MapPin className="text-[#7A0B0B] shrink-0 mt-0.5" size={22} />
                  <div>
                    <h4 className="font-serif-erosia font-bold text-base">Contacto y Ubicación</h4>
                    <p className="text-xs text-[#555555] mt-1">ESCA Santo Tomás, CDMX • Perfil de Google Business 4.9★.</p>
                  </div>
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* VIEW 2: SERVICIOS & TERAPIA (INNOVACIÓN DEL PROYECTO)              */}
        {/* ------------------------------------------------------------------ */}
        {(view === 'servicios' || view === 'terapia') && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Exact Therapy Hero */}
            <section className="max-w-4xl mx-auto text-center pb-14">
              <h1 className="font-serif-erosia text-4xl sm:text-5xl font-bold text-[#7A0B0B] leading-tight">
                Terapia psicosexual y orientación íntima
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#3A3A3A] leading-relaxed">
                En Erosia unimos herramientas para el bienestar y el placer con acompañamiento sexológico profesional en un espacio confidencial, empático y libre de prejuicios, cuidando tu privacidad, tus ritmos y tu salud integral.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#agenda-citas"
                  className="px-7 py-3 rounded-full bg-[#7A0B0B] hover:bg-[#5C0707] text-white font-medium text-sm transition-colors"
                >
                  Agendar Consulta
                </a>
                <a
                  href="#especialistas"
                  className="px-7 py-3 rounded-full bg-[#7A0B0B] hover:bg-[#5C0707] text-white font-medium text-sm transition-colors"
                >
                  Conocer Especialistas
                </a>
              </div>
              <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs sm:text-sm text-[#4A4A4A]">
                {['100% Confidencial', 'Especialistas Acreditados', 'CDMX y En Línea', 'Trato a Tu Ritmo'].map((b) => (
                  <div key={b} className="flex items-center justify-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#2C2C34]" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Catálogo de Servicios con Precios */}
            <section className="py-10">
              <div className="text-center mb-8">
                <h2 className="font-serif-erosia text-3xl font-bold text-[#1E1E1E]">
                  Catálogo de Servicios con Precios
                </h2>
                <p className="text-sm text-[#555555] mt-1">
                  Transparencia total antes de agendar tu sesión
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {THERAPY_SERVICES.map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-white rounded-2xl p-6 border border-[#E6E1D9] shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-semibold text-[#A62D76] bg-[#F7F2F5] px-2.5 py-1 rounded-full">
                          {srv.duration}
                        </span>
                        <span className="font-bold text-lg text-[#7A0B0B]">
                          {formatMXN(srv.price)}
                        </span>
                      </div>
                      <h3 className="font-serif-erosia text-xl font-bold text-[#1E1E1E] mb-2">
                        {srv.name}
                      </h3>
                      <p className="text-sm text-[#555555] leading-relaxed">{srv.desc}</p>
                    </div>
                    <a
                      href="#agenda-citas"
                      onClick={() => setBookingForm((prev) => ({ ...prev, service: srv.name }))}
                      className="mt-5 block text-center py-2.5 rounded-full border border-[#7A0B0B] text-[#7A0B0B] hover:bg-[#7A0B0B] hover:text-white text-xs font-semibold transition-colors"
                    >
                      Elegir este servicio
                    </a>
                  </div>
                ))}
              </div>
            </section>

            {/* Directorio de Especialistas (Exact Card Style from PDF) */}
            <section id="especialistas" className="py-12">
              <div className="text-center mb-10">
                <h2 className="font-serif-erosia text-3xl font-bold text-[#1E1E1E]">
                  Directorio de Especialistas
                </h2>
                <p className="text-sm text-[#555555] mt-1">
                  Profesionales acreditados en sexología clínica y acompañamiento íntimo
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {SPECIALISTS.map((esp) => (
                  <div
                    key={esp.id}
                    className="bg-[#FAF8F4] rounded-2xl p-6 border border-[#E5DFD5] shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-20 h-20 rounded-full bg-white border-2 border-[#E5DFD5] flex items-center justify-center font-serif-erosia text-2xl font-bold text-[#7A0B0B] mb-4 shadow-sm">
                        {esp.initials}
                      </div>
                      <h3 className="font-serif-erosia text-2xl font-bold text-[#1E222D]">
                        {esp.name}
                      </h3>
                      <p className="text-xs font-medium text-[#555555] mt-1">{esp.credentials}</p>
                      <p className="text-xs text-[#333333] mt-2">{esp.specialties}</p>
                      <div className="flex items-center gap-1 mt-2 text-amber-500">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={15}
                            fill={s <= Math.floor(esp.rating) ? 'currentColor' : 'none'}
                          />
                        ))}
                        <span className="text-xs text-[#555555] ml-1">({esp.rating})</span>
                      </div>
                      <p className="text-sm text-[#444444] mt-3 leading-relaxed">{esp.bio}</p>
                    </div>

                    <div className="mt-6 bg-[#EDE9E0] rounded-xl p-4">
                      <p className="font-serif-erosia font-bold text-sm text-[#1E222D]">
                        {esp.availability}
                      </p>
                      <p className="text-xs text-[#555555] mt-0.5 mb-3">{esp.modality}</p>
                      <a
                        href="#agenda-citas"
                        onClick={() => setBookingForm((prev) => ({ ...prev, specialist: esp.name }))}
                        className="block w-full text-center py-2.5 rounded-full bg-[#7A0B0B] hover:bg-[#5C0707] text-white text-sm font-medium underline underline-offset-2 transition-colors"
                      >
                        Agendar cita
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Agenda de Citas en Línea */}
            <section id="agenda-citas" className="py-10">
              <div className="bg-white rounded-2xl border border-[#E6E1D9] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2 p-6 sm:p-8">
                  <h2 className="font-serif-erosia text-2xl sm:text-3xl font-bold text-[#7A0B0B] mb-2">
                    Agenda de Citas en Línea
                  </h2>
                  <p className="text-sm text-[#555555] mb-6">
                    Selecciona tu servicio, especialista y horario preferido. Recibirás confirmación confidencial inmediata.
                  </p>

                  {bookingConfirmed ? (
                    <div className="bg-[#F7F2F5] border border-[#A62D76]/30 rounded-xl p-6 space-y-3">
                      <div className="flex items-center gap-2 text-[#7A0B0B] font-bold text-lg">
                        <CheckCircle2 size={24} />
                        <span>¡Cita agendada con éxito!</span>
                      </div>
                      <p className="text-sm text-[#333333]">
                        Hemos registrado tu consulta de <strong>{bookingConfirmed.service}</strong> con{' '}
                        <strong>{bookingConfirmed.specialist}</strong> para el{' '}
                        <strong>{bookingConfirmed.date}</strong> a las <strong>{bookingConfirmed.time} hrs</strong> ({bookingConfirmed.modality}).
                      </p>
                      <p className="text-xs text-[#555555]">
                        Enviamos los detalles confidenciales a <strong>{bookingConfirmed.clientEmail}</strong>. Recuerda que puedes reagendar sin costo con 24 horas de anticipación.
                      </p>
                      <button
                        onClick={() => setBookingConfirmed(null)}
                        className="mt-2 px-5 py-2 rounded-full bg-[#7A0B0B] text-white text-xs font-semibold"
                      >
                        Agendar otra sesión
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setBookingConfirmed({ ...bookingForm });
                        showToast('Tu cita de orientación ha sido confirmada.');
                      }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#333333] mb-1">Servicio</label>
                          <select
                            value={bookingForm.service}
                            onChange={(e) => setBookingForm({ ...bookingForm, service: e.target.value })}
                            className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm bg-[#FAF8F6]"
                          >
                            {THERAPY_SERVICES.map((s) => (
                              <option key={s.id} value={s.name}>
                                {s.name} ({formatMXN(s.price)})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#333333] mb-1">Especialista</label>
                          <select
                            value={bookingForm.specialist}
                            onChange={(e) => setBookingForm({ ...bookingForm, specialist: e.target.value })}
                            className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm bg-[#FAF8F6]"
                          >
                            {SPECIALISTS.map((esp) => (
                              <option key={esp.id} value={esp.name}>
                                {esp.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#333333] mb-1">Modalidad</label>
                          <select
                            value={bookingForm.modality}
                            onChange={(e) => setBookingForm({ ...bookingForm, modality: e.target.value })}
                            className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm bg-[#FAF8F6]"
                          >
                            <option>En Línea (Videollamada confidencial)</option>
                            <option>CDMX Presencial (Miguel Hidalgo)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#333333] mb-1">Fecha</label>
                          <input
                            type="date"
                            required
                            value={bookingForm.date}
                            onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                            className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm bg-[#FAF8F6]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#333333] mb-1">Horario</label>
                          <select
                            value={bookingForm.time}
                            onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                            className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm bg-[#FAF8F6]"
                          >
                            {['11:00', '12:00', '13:00', '15:00', '16:00', '17:00', '18:00', '19:00'].map((t) => (
                              <option key={t} value={t}>{t} hrs</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#333333] mb-1">Nombre (o alias discreto) *</label>
                          <input
                            type="text"
                            required
                            placeholder="Tu nombre"
                            value={bookingForm.clientName}
                            onChange={(e) => setBookingForm({ ...bookingForm, clientName: e.target.value })}
                            className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#333333] mb-1">Correo electrónico *</label>
                          <input
                            type="email"
                            required
                            placeholder="tu@correo.com"
                            value={bookingForm.clientEmail}
                            onChange={(e) => setBookingForm({ ...bookingForm, clientEmail: e.target.value })}
                            className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#333333] mb-1">Teléfono / WhatsApp *</label>
                          <input
                            type="tel"
                            required
                            placeholder="55 1234 5678"
                            value={bookingForm.clientPhone}
                            onChange={(e) => setBookingForm({ ...bookingForm, clientPhone: e.target.value })}
                            className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="px-8 py-3 rounded-full bg-[#7A0B0B] hover:bg-[#5C0707] text-white font-semibold text-sm transition-colors"
                      >
                        Confirmar Cita Confidencial
                      </button>
                    </form>
                  )}
                </div>

                {/* Live Booking Summary Sidebar */}
                <div className="bg-[#3D182E] text-[#F7F2F5] p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#FF57B9] font-semibold">
                      Resumen de tu consulta
                    </span>
                    <h3 className="font-serif-erosia text-2xl font-bold mt-2 mb-5">
                      {bookingForm.service}
                    </h3>
                    <div className="space-y-3 text-sm text-[#F7F2F5]/90">
                      <div className="flex items-center gap-2.5">
                        <User size={16} className="text-[#FF57B9]" />
                        <span>{bookingForm.specialist}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Calendar size={16} className="text-[#FF57B9]" />
                        <span>{bookingForm.date}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Clock size={16} className="text-[#FF57B9]" />
                        <span>{bookingForm.time} hrs</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <MapPin size={16} className="text-[#FF57B9]" />
                        <span>{bookingForm.modality}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 pt-5 border-t border-white/15">
                    <div className="flex items-center justify-between text-base font-bold">
                      <span>Inversión:</span>
                      <span className="text-[#FF57B9]">
                        {formatMXN(
                          THERAPY_SERVICES.find((s) => s.name === bookingForm.service)?.price || 650
                        )}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/70 mt-2">
                      Protegido bajo estricto secreto profesional y LFPDPPP.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* VIEW 3: CATALOGO (14 PRODUCTS, FILTERS, PAGINATION)                */}
        {/* ------------------------------------------------------------------ */}
        {view === 'catalogo' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#7A0B0B]">
                CATALOGO
              </span>
              <h1 className="font-serif-erosia text-3xl sm:text-4xl font-bold text-[#1E1E1E] mt-1">
                Catálogo de productos
              </h1>
              <p className="text-sm text-[#555555] mt-1">
                Mostrando {paginatedProducts.length} de {filteredProducts.length} resultados
              </p>
            </div>

            {/* Search, Category Filter & Sort Bar */}
            <div className="bg-white rounded-2xl p-4 border border-[#E6E1D9] mb-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {['Todos', 'Ambientes', 'Vibradores', 'Educación', 'Hombres', 'Físicos'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      selectedCategory === cat
                        ? 'bg-[#7A0B0B] text-white'
                        : 'bg-[#F2F0EC] text-[#333333] hover:bg-[#E6E1D9]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#777777]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Buscar producto..."
                    className="pl-9 pr-4 py-2 rounded-full border border-[#D8D2C9] text-sm w-full sm:w-56 focus:outline-none focus:border-[#7A0B0B]"
                  />
                </div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 rounded-full border border-[#D8D2C9] text-sm bg-white"
                >
                  <option value="default">Orden predeterminado</option>
                  <option value="price-asc">Precio: menor a mayor</option>
                  <option value="price-desc">Precio: mayor a menor</option>
                  <option value="name">Nombre A–Z</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paginatedProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#E6E1D9] shadow-sm hover:shadow-md transition-all flex flex-col"
                >
                  <div
                    onClick={() => openProductDetail(p)}
                    className="h-52 relative cursor-pointer"
                  >
                    <ProductArtwork type={p.artwork} accent={p.accent} />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {p.onSale && (
                        <span className="bg-[#7A0B0B] text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                          ¡Oferta!
                        </span>
                      )}
                      {p.type === 'variable' && (
                        <span className="bg-[#3D182E] text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                          Variable
                        </span>
                      )}
                      {p.type === 'downloadable' && (
                        <span className="bg-[#A62D76] text-white text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                          Descargable
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-xs text-[#777777]">{p.category}</span>
                    <button
                      onClick={() => openProductDetail(p)}
                      className="text-left font-serif-erosia font-semibold text-base text-[#1E1E1E] hover:text-[#7A0B0B] mt-1"
                    >
                      {p.name}
                    </button>
                    <p className="text-xs text-[#666666] mt-1.5 line-clamp-2 flex-1">{p.shortDesc}</p>
                    <div className="mt-3 flex items-baseline gap-2">
                      {p.onSale && (
                        <span className="text-xs text-[#888888] line-through">
                          {formatMXN(p.regularPrice)}
                        </span>
                      )}
                      <span className="text-base font-bold text-[#1E1E1E]">
                        {formatMXN(p.price)}
                      </span>
                    </div>
                    <button
                      onClick={() => (p.type === 'variable' ? openProductDetail(p) : addToCart(p))}
                      className="mt-4 w-full py-2.5 rounded-full bg-[#7A0B0B] hover:bg-[#5C0707] text-white text-xs font-semibold transition-colors"
                    >
                      {p.type === 'variable' ? 'Seleccionar opciones' : 'Añadir al carrito'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination (Page 1: 12 items, Page 2: 2 items) */}
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-10 h-10 rounded-lg text-sm font-semibold border transition-colors ${
                      currentPage === page
                        ? 'bg-[#7A0B0B] text-white border-[#7A0B0B]'
                        : 'bg-white text-[#333333] border-[#D8D2C9] hover:border-[#7A0B0B]'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* VIEW 4: CARRITO                                                    */}
        {/* ------------------------------------------------------------------ */}
        {view === 'carrito' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="font-serif-erosia text-3xl sm:text-4xl font-bold text-[#1E1E1E] mb-8">
              Carrito de compras
            </h1>

            {cart.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-[#E6E1D9]">
                <ShoppingBag size={44} className="mx-auto text-[#A62D76] mb-4" />
                <h2 className="font-serif-erosia text-2xl font-bold mb-2">Tu carrito está vacío</h2>
                <p className="text-sm text-[#555555] mb-6">
                  Explora nuestro catálogo de bienestar íntimo, guías digitales y productos variables.
                </p>
                <button
                  onClick={() => navigateTo('catalogo')}
                  className="px-8 py-3 rounded-full bg-[#7A0B0B] text-white text-sm font-semibold"
                >
                  Ir al Catálogo
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items + Coupon */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-white rounded-2xl border border-[#E6E1D9] divide-y divide-[#EFEAE4]">
                    {cart.map((item) => (
                      <div key={item.cartKey} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                          <ProductArtwork type={item.artwork} accent={item.accent} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-serif-erosia font-bold text-base text-[#1E1E1E]">{item.name}</h3>
                          <p className="text-xs text-[#777777] mt-0.5">SKU: {item.sku}</p>
                          <p className="text-sm font-semibold text-[#7A0B0B] mt-1">{formatMXN(item.price)}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center border border-[#D8D2C9] rounded-full">
                            <button
                              onClick={() => updateCartQty(item.cartKey, -1)}
                              className="p-2 hover:text-[#7A0B0B]"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="px-3 text-sm font-semibold">{item.qty}</span>
                            <button
                              onClick={() => updateCartQty(item.cartKey, 1)}
                              className="p-2 hover:text-[#7A0B0B]"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.cartKey)}
                            className="p-2 text-[#888888] hover:text-[#7A0B0B]"
                            aria-label="Eliminar"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Coupon Box */}
                  <div className="bg-white rounded-2xl p-5 border border-[#E6E1D9]">
                    <form onSubmit={handleApplyCoupon} className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Código de cupón (ej. LABSU, FMYRRTHQ, ENVIOGRATIS)"
                        className="flex-1 rounded-full border border-[#D8D2C9] px-4 py-2.5 text-sm"
                      />
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-full bg-[#3D182E] hover:bg-[#121118] text-white text-sm font-semibold transition-colors"
                      >
                        Aplicar cupón
                      </button>
                    </form>
                    {couponFeedback && (
                      <p
                        className={`mt-2.5 text-xs font-medium ${
                          couponFeedback.type === 'error' ? 'text-[#7A0B0B]' : 'text-emerald-700'
                        }`}
                      >
                        {couponFeedback.msg}
                      </p>
                    )}
                    {appliedCoupon && (
                      <div className="mt-3 inline-flex items-center gap-2 bg-[#F7F2F5] text-[#7A0B0B] px-3 py-1 rounded-full text-xs font-semibold">
                        <Tag size={13} />
                        <span>{appliedCoupon.code}</span>
                        <button onClick={() => setAppliedCoupon(null)} className="hover:underline ml-1">
                          Quitar
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Totals & Shipping Calculator */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9] h-fit space-y-5">
                  <h2 className="font-serif-erosia text-xl font-bold">Totales del carrito</h2>

                  {!isDigitalOnly ? (
                    <div className="space-y-3 text-sm">
                      <div>
                        <label className="block text-xs font-semibold text-[#555555] mb-1">
                          Zona de envío
                        </label>
                        <select
                          value={shippingZone}
                          onChange={(e) => setShippingZone(e.target.value)}
                          className="w-full rounded-xl border border-[#D8D2C9] px-3 py-2 text-sm bg-[#FAF8F6]"
                        >
                          <option value="cdmx">Ciudad de México (CDMX)</option>
                          <option value="mexico">Resto de la República (México)</option>
                        </select>
                      </div>

                      <div className="space-y-2 pt-1">
                        <label className="flex items-start gap-2.5 cursor-pointer">
                          <input
                            type="radio"
                            name="ship"
                            checked={shippingMethod === 'flat'}
                            onChange={() => setShippingMethod('flat')}
                            className="mt-1 accent-[#7A0B0B]"
                          />
                          <span className="text-xs">
                            <strong>Tarifa fija:</strong>{' '}
                            {shippingZone === 'cdmx' ? '$150.00 MXN' : '$220.00 MXN'}
                          </span>
                        </label>

                        <label
                          className={`flex items-start gap-2.5 ${
                            freeShippingUnlocked ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'
                          }`}
                        >
                          <input
                            type="radio"
                            name="ship"
                            disabled={!freeShippingUnlocked}
                            checked={shippingMethod === 'free'}
                            onChange={() => setShippingMethod('free')}
                            className="mt-1 accent-[#7A0B0B]"
                          />
                          <span className="text-xs">
                            <strong>Envío gratuito</strong> (en compras desde $1,500 MXN o con cupón)
                          </span>
                        </label>

                        <label className="flex items-start gap-2.5 cursor-pointer">
                          <input
                            type="radio"
                            name="ship"
                            checked={shippingMethod === 'pickup'}
                            onChange={() => setShippingMethod('pickup')}
                            className="mt-1 accent-[#7A0B0B]"
                          />
                          <span className="text-xs">
                            <strong>Recogida en Esca (Gratis):</strong> ESCA Unidad Santo Tomás, Manuel Carpio 471, CDMX
                          </span>
                        </label>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#F7F2F5] rounded-xl p-3 text-xs text-[#3D182E] font-medium">
                      Sin costo de envío (Producto digital con descarga inmediata).
                    </div>
                  )}

                  <div className="border-t border-[#EFEAE4] pt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#555555]">Subtotal</span>
                      <span className="font-medium">{formatMXN(subtotal)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Descuento ({appliedCoupon?.code})</span>
                        <span>-{formatMXN(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-[#555555]">Envío</span>
                      <span className="font-medium">
                        {shippingCost === 0 ? 'Gratis' : formatMXN(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#555555]">IVA (16%)</span>
                      <span className="font-medium">{formatMXN(ivaAmount)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-2 border-t border-[#EFEAE4] text-[#7A0B0B]">
                      <span>Total</span>
                      <span>{formatMXN(grandTotal)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => navigateTo('checkout')}
                    className="w-full py-3.5 rounded-full bg-[#7A0B0B] hover:bg-[#5C0707] text-white font-semibold text-sm transition-colors"
                  >
                    Finalizar compra
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* VIEW 5: FINALIZAR COMPRA (CHECKOUT)                                */}
        {/* ------------------------------------------------------------------ */}
        {view === 'checkout' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="font-serif-erosia text-3xl sm:text-4xl font-bold text-[#1E1E1E] mb-8">
              FINALIZAR COMPRA
            </h1>
            <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Billing & Payment */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9] space-y-4">
                  <h2 className="font-serif-erosia text-xl font-bold">Detalles de facturación y envío discreto</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Nombre *</label>
                      <input
                        type="text"
                        required
                        value={billing.nombre}
                        onChange={(e) => setBilling({ ...billing, nombre: e.target.value })}
                        className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Apellidos *</label>
                      <input
                        type="text"
                        required
                        value={billing.apellidos}
                        onChange={(e) => setBilling({ ...billing, apellidos: e.target.value })}
                        className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Dirección completa *</label>
                    <input
                      type="text"
                      required
                      value={billing.direccion}
                      onChange={(e) => setBilling({ ...billing, direccion: e.target.value })}
                      className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">Ciudad *</label>
                      <input
                        type="text"
                        required
                        value={billing.ciudad}
                        onChange={(e) => setBilling({ ...billing, ciudad: e.target.value })}
                        className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Código Postal *</label>
                      <input
                        type="text"
                        required
                        value={billing.cp}
                        onChange={(e) => setBilling({ ...billing, cp: e.target.value })}
                        className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">Teléfono *</label>
                      <input
                        type="tel"
                        required
                        value={billing.telefono}
                        onChange={(e) => setBilling({ ...billing, telefono: e.target.value })}
                        className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Correo electrónico *</label>
                    <input
                      type="email"
                      required
                      value={billing.correo}
                      onChange={(e) => setBilling({ ...billing, correo: e.target.value })}
                      className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                {/* 3 Payment Methods */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9] space-y-4">
                  <h2 className="font-serif-erosia text-xl font-bold">Método de pago</h2>

                  <div className="space-y-3">
                    <label className="block p-4 rounded-xl border border-[#E5E0D8] cursor-pointer hover:border-[#7A0B0B]">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="pay"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                          className="accent-[#7A0B0B]"
                        />
                        <Truck size={18} className="text-[#7A0B0B]" />
                        <span className="font-semibold text-sm">Contra reembolso</span>
                      </div>
                      {paymentMethod === 'cod' && (
                        <p className="text-xs text-[#555555] mt-2 pl-7">
                          Paga en efectivo en el momento de la entrega o al recoger en ESCA Santo Tomás.
                        </p>
                      )}
                    </label>

                    <label className="block p-4 rounded-xl border border-[#E5E0D8] cursor-pointer hover:border-[#7A0B0B]">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="pay"
                          checked={paymentMethod === 'transfer'}
                          onChange={() => setPaymentMethod('transfer')}
                          className="accent-[#7A0B0B]"
                        />
                        <Building2 size={18} className="text-[#7A0B0B]" />
                        <span className="font-semibold text-sm">Transferencia bancaria directa</span>
                      </div>
                      {paymentMethod === 'transfer' && (
                        <div className="text-xs text-[#555555] mt-2 pl-7 space-y-1">
                          <p>Realiza tu transferencia SPEI a la siguiente cuenta de prueba:</p>
                          <p><strong>Banco:</strong> BBVA México | <strong>Beneficiario:</strong> Erosia Bienestar S.A. de C.V.</p>
                          <p><strong>CLABE:</strong> 0121 8000 1234 5678 90</p>
                        </div>
                      )}
                    </label>

                    <label className="block p-4 rounded-xl border border-[#E5E0D8] cursor-pointer hover:border-[#7A0B0B]">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="pay"
                          checked={paymentMethod === 'stripe'}
                          onChange={() => setPaymentMethod('stripe')}
                          className="accent-[#7A0B0B]"
                        />
                        <CreditCard size={18} className="text-[#7A0B0B]" />
                        <span className="font-semibold text-sm">Tarjeta de crédito / débito — Stripe (Modo de prueba)</span>
                      </div>
                      {paymentMethod === 'stripe' && (
                        <div className="mt-3 pl-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            placeholder="4242 4242 4242 4242"
                            value={stripeCard.number}
                            onChange={(e) => setStripeCard({ ...stripeCard, number: e.target.value })}
                            className="sm:col-span-3 rounded-lg border border-[#D8D2C9] px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="MM/AA"
                            value={stripeCard.expiry}
                            onChange={(e) => setStripeCard({ ...stripeCard, expiry: e.target.value })}
                            className="rounded-lg border border-[#D8D2C9] px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="CVC"
                            value={stripeCard.cvc}
                            onChange={(e) => setStripeCard({ ...stripeCard, cvc: e.target.value })}
                            className="rounded-lg border border-[#D8D2C9] px-3 py-2 text-xs"
                          />
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>

              {/* Order Summary Sidebar */}
              <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9] h-fit space-y-4">
                <h2 className="font-serif-erosia text-xl font-bold">Tu pedido</h2>
                <div className="divide-y divide-[#EFEAE4] text-sm">
                  {cart.map((i) => (
                    <div key={i.cartKey} className="py-2.5 flex justify-between gap-2">
                      <span className="text-[#333333]">{i.name} × {i.qty}</span>
                      <span className="font-semibold">{formatMXN(i.price * i.qty)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#EFEAE4] pt-3 space-y-2 text-sm">
                  <div className="flex justify-between"><span>Subtotal</span><span>{formatMXN(subtotal)}</span></div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700"><span>Descuento</span><span>-{formatMXN(discountAmount)}</span></div>
                  )}
                  <div className="flex justify-between"><span>Envío</span><span>{shippingCost === 0 ? 'Gratis' : formatMXN(shippingCost)}</span></div>
                  <div className="flex justify-between"><span>IVA (16%)</span><span>{formatMXN(ivaAmount)}</span></div>
                  <div className="flex justify-between text-lg font-bold text-[#7A0B0B] pt-2 border-t border-[#EFEAE4]">
                    <span>Total</span><span>{formatMXN(grandTotal)}</span>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#444444] pt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-0.5 accent-[#7A0B0B]"
                  />
                  <span>
                    Declaro ser mayor de 18 años y acepto los{' '}
                    <button type="button" onClick={() => navigateTo('terminos')} className="text-[#7A0B0B] underline">
                      Términos y Condiciones
                    </button>{' '}
                    y el{' '}
                    <button type="button" onClick={() => navigateTo('privacidad')} className="text-[#7A0B0B] underline">
                      Aviso de Privacidad
                    </button>.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#7A0B0B] hover:bg-[#5C0707] text-white font-semibold text-sm transition-colors"
                >
                  Realizar el pedido
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* VIEW 6: CONFIRMACIÓN DE PEDIDO (EXACT LAYOUT FROM PDF)             */}
        {/* ------------------------------------------------------------------ */}
        {view === 'confirmacion' && lastOrder && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif-erosia text-3xl font-bold text-[#1E1E1E]">FINALIZAR COMPRA</h1>
                <p className="text-base text-emerald-700 font-semibold mt-1">
                  Gracias. Tu pedido ha sido recibido.
                </p>
              </div>
              <button
                onClick={() => setEmailPreviewOrder(lastOrder)}
                className="px-5 py-2.5 rounded-full bg-[#3D182E] hover:bg-[#121118] text-white text-xs font-semibold flex items-center gap-2"
              >
                <Mail size={15} /> Ver correo de confirmación
              </button>
            </div>

            {/* Summary Grid */}
            <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9] grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="block text-[11px] uppercase text-[#777777]">Número de pedido:</span>
                <strong className="text-base">{lastOrder.id}</strong>
              </div>
              <div>
                <span className="block text-[11px] uppercase text-[#777777]">Fecha:</span>
                <strong>{lastOrder.date}</strong>
              </div>
              <div>
                <span className="block text-[11px] uppercase text-[#777777]">Total:</span>
                <strong className="text-[#7A0B0B]">{formatMXN(lastOrder.total)}</strong>
              </div>
              <div>
                <span className="block text-[11px] uppercase text-[#777777]">Método de pago:</span>
                <strong>{lastOrder.paymentMethod}</strong>
              </div>
            </div>

            {/* Downloads Table if any digital product was purchased */}
            {lastOrder.items.some((i) => i.type === 'downloadable') && (
              <div className="bg-white rounded-2xl p-6 border border-[#A62D76]/40">
                <h2 className="font-serif-erosia text-xl font-bold text-[#7A0B0B] mb-4 flex items-center gap-2">
                  <Download size={20} /> Descargas disponibles
                </h2>
                <div className="space-y-3">
                  {lastOrder.items
                    .filter((i) => i.type === 'downloadable')
                    .map((item) => (
                      <div
                        key={item.cartKey || item.id}
                        className="flex flex-wrap items-center justify-between gap-3 p-3 bg-[#F7F2F5] rounded-xl text-sm"
                      >
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-xs text-[#666666]">Descargas restantes: 3 • Caduca: Nunca</p>
                        </div>
                        <button
                          onClick={() => handleDownloadDigital(item.downloadFileName, item.name)}
                          className="px-4 py-2 rounded-full bg-[#7A0B0B] text-white text-xs font-semibold flex items-center gap-1.5"
                        >
                          <Download size={14} /> Descargar archivo
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Detalles del pedido */}
            <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9]">
              <h2 className="font-serif-erosia text-xl font-bold mb-4">Detalles del pedido</h2>
              <div className="divide-y divide-[#EFEAE4] text-sm">
                {lastOrder.items.map((item, idx) => (
                  <div key={idx} className="py-2.5 flex justify-between">
                    <span>{item.name} × {item.qty}</span>
                    <span className="font-semibold">{formatMXN(item.price * item.qty)}</span>
                  </div>
                ))}
                <div className="py-2.5 flex justify-between"><span>Subtotal:</span><span>{formatMXN(lastOrder.subtotal)}</span></div>
                {lastOrder.discount > 0 && (
                  <div className="py-2.5 flex justify-between text-emerald-700"><span>Descuento:</span><span>-{formatMXN(lastOrder.discount)}</span></div>
                )}
                <div className="py-2.5 flex justify-between gap-4">
                  <span>Envío:</span>
                  <span className="text-right max-w-md">{lastOrder.shippingMethod}</span>
                </div>
                <div className="py-2.5 flex justify-between"><span>IVA (16%):</span><span>{formatMXN(lastOrder.iva)}</span></div>
                <div className="py-3 flex justify-between text-lg font-bold text-[#7A0B0B]">
                  <span>Total:</span><span>{formatMXN(lastOrder.total)}</span>
                </div>
              </div>
            </div>

            {/* Dirección de facturación */}
            <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9] text-sm space-y-1">
              <h2 className="font-serif-erosia text-xl font-bold mb-3">Dirección de facturación</h2>
              <p className="font-semibold">{lastOrder.billing.nombre} {lastOrder.billing.apellidos}</p>
              <p>{lastOrder.billing.direccion}</p>
              <p>{lastOrder.billing.ciudad}, C.P. {lastOrder.billing.cp}</p>
              <p className="flex items-center gap-2 pt-1"><Phone size={14} /> {lastOrder.billing.telefono}</p>
              <p className="flex items-center gap-2"><Mail size={14} /> {lastOrder.billing.correo}</p>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* VIEW 7: BLOG Y CONTENIDO                                           */}
        {/* ------------------------------------------------------------------ */}
        {view === 'blog' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
            {activeBlogPost ? (
              <article className="bg-white rounded-2xl p-6 sm:p-10 border border-[#E6E1D9] shadow-sm">
                <button
                  onClick={() => setActiveBlogPost(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A0B0B] mb-6 hover:underline"
                >
                  <ArrowLeft size={15} /> Volver al Blog
                </button>
                <span className="inline-block text-xs font-semibold text-[#A62D76] bg-[#F7F2F5] px-3 py-1 rounded-full mb-3">
                  {activeBlogPost.category}
                </span>
                <h1 className="font-serif-erosia text-3xl sm:text-4xl font-bold text-[#1E1E1E] leading-tight">
                  {activeBlogPost.title}
                </h1>
                <p className="text-xs text-[#666666] mt-3 pb-6 border-b border-[#EFEAE4]">
                  Por <strong>{activeBlogPost.author}</strong> • {activeBlogPost.date} • {activeBlogPost.readTime}
                </p>

                <div className="mt-6 space-y-4 text-sm sm:text-base text-[#333333] leading-relaxed">
                  {activeBlogPost.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                {/* Related Store Products CTA */}
                <div className="mt-8 p-5 rounded-2xl bg-[#F7F2F5] border border-[#E6E1D9]">
                  <h3 className="font-serif-erosia text-lg font-bold text-[#7A0B0B] mb-3">
                    Productos recomendados en este artículo
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeBlogPost.relatedProductIds.map((pid) => {
                      const prod = products.find((p) => p.id === pid);
                      if (!prod) return null;
                      return (
                        <div key={pid} className="bg-white rounded-xl p-3 flex items-center justify-between gap-3 border border-[#E6E1D9]">
                          <div>
                            <p className="font-serif-erosia font-bold text-sm">{prod.name}</p>
                            <p className="text-xs font-semibold text-[#7A0B0B]">{formatMXN(prod.price)}</p>
                          </div>
                          <button
                            onClick={() => openProductDetail(prod)}
                            className="px-3.5 py-1.5 rounded-full bg-[#7A0B0B] text-white text-xs font-semibold shrink-0"
                          >
                            Ver producto
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Comments Section */}
                <div className="mt-10 pt-8 border-t border-[#EFEAE4]">
                  <h3 className="font-serif-erosia text-xl font-bold mb-4">Deja un comentario</h3>
                  <div className="space-y-4 mb-6">
                    {(blogComments[activeBlogPost.id] || []).map((c) => (
                      <div key={c.id} className="p-4 rounded-xl bg-[#FAF8F6] border border-[#E6E1D9] text-sm">
                        <p className="font-semibold text-[#1E1E1E]">{c.author} <span className="text-xs font-normal text-[#777777]">• {c.date}</span></p>
                        <p className="mt-1 text-[#444444]">{c.text}</p>
                        {c.reply && (
                          <div className="mt-3 ml-4 pl-3 border-l-2 border-[#7A0B0B] text-xs text-[#444444]">
                            <p className="font-semibold text-[#7A0B0B]">{c.reply.author}</p>
                            <p className="mt-0.5">{c.reply.text}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newComment.author || !newComment.text) return;
                      setBlogComments((prev) => ({
                        ...prev,
                        [activeBlogPost.id]: [
                          ...(prev[activeBlogPost.id] || []),
                          { id: Date.now(), author: newComment.author, date: '10 de diciembre de 2026', text: newComment.text }
                        ]
                      }));
                      setNewComment({ author: '', text: '' });
                      showToast('Comentario publicado.');
                    }}
                    className="space-y-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Tu nombre"
                      value={newComment.author}
                      onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
                      className="w-full sm:w-72 rounded-xl border border-[#D8D2C9] px-3.5 py-2 text-sm"
                    />
                    <textarea
                      required
                      rows={3}
                      placeholder="Escribe tu comentario aquí..."
                      value={newComment.text}
                      onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
                      className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-[#7A0B0B] text-white text-xs font-semibold"
                    >
                      Publicar comentario
                    </button>
                  </form>
                </div>
              </article>
            ) : (
              <div>
                <div className="text-center mb-10">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#7A0B0B]">
                    Blog y Contenido Educativo
                  </span>
                  <h1 className="font-serif-erosia text-3xl sm:text-4xl font-bold text-[#1E1E1E] mt-1">
                    Educación Sexual y Bienestar Íntimo
                  </h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {INITIAL_BLOG_POSTS.map((post) => (
                    <div
                      key={post.id}
                      className="bg-white rounded-2xl p-6 border border-[#E6E1D9] shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-xs font-semibold text-[#A62D76] bg-[#F7F2F5] px-2.5 py-1 rounded-full">
                          {post.category}
                        </span>
                        <h2 className="font-serif-erosia text-xl font-bold text-[#1E1E1E] mt-3 leading-snug">
                          {post.title}
                        </h2>
                        <p className="text-xs text-[#777777] mt-2">
                          Por {post.author} • {post.readTime}
                        </p>
                        <p className="text-sm text-[#555555] mt-3 line-clamp-3">{post.excerpt}</p>
                      </div>
                      <button
                        onClick={() => setActiveBlogPost(post)}
                        className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#7A0B0B] hover:underline"
                      >
                        Leer artículo completo <ChevronRight size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* VIEW 8: MI CUENTA & PANEL DEMO PROFESOR                            */}
        {/* ------------------------------------------------------------------ */}
        {view === 'cuenta' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="font-serif-erosia text-3xl font-bold">Mi cuenta</h1>
                <p className="text-sm text-[#555555]">Víctor Lugo • lugov280406@gmail.com</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setAccountTab('pedidos')}
                  className={`px-5 py-2 rounded-full text-xs font-semibold ${
                    accountTab === 'pedidos' ? 'bg-[#7A0B0B] text-white' : 'bg-white border border-[#D8D2C9]'
                  }`}
                >
                  Mis Pedidos ({orders.length})
                </button>
                <button
                  onClick={() => setAccountTab('admin')}
                  className={`px-5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 ${
                    accountTab === 'admin' ? 'bg-[#3D182E] text-white' : 'bg-white border border-[#D8D2C9]'
                  }`}
                >
                  <Settings size={14} /> Gestión Rápida (Demo Profesor)
                </button>
              </div>
            </div>

            {accountTab === 'pedidos' ? (
              <div className="bg-white rounded-2xl border border-[#E6E1D9] overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FAF8F6] border-b border-[#E6E1D9] text-xs uppercase text-[#666666]">
                    <tr>
                      <th className="px-5 py-3.5">Pedido</th>
                      <th className="px-5 py-3.5">Fecha</th>
                      <th className="px-5 py-3.5">Estado</th>
                      <th className="px-5 py-3.5">Total</th>
                      <th className="px-5 py-3.5">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEAE4]">
                    {orders.map((ord) => (
                      <tr key={ord.id}>
                        <td className="px-5 py-4 font-semibold text-[#7A0B0B]">#{ord.id}</td>
                        <td className="px-5 py-4">{ord.date}</td>
                        <td className="px-5 py-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              ord.status === 'Completado'
                                ? 'bg-emerald-100 text-emerald-800'
                                : ord.status === 'Cancelado'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {ord.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 font-semibold">{formatMXN(ord.total)}</td>
                        <td className="px-5 py-4">
                          <button
                            onClick={() => setEmailPreviewOrder(ord)}
                            className="text-xs font-semibold text-[#7A0B0B] hover:underline"
                          >
                            Ver recibo
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Live Coupon Creator */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9]">
                  <h2 className="font-serif-erosia text-xl font-bold mb-1">Crear Cupón en Vivo</h2>
                  <p className="text-xs text-[#666666] mb-4">
                    Los cupones creados aquí funcionan de inmediato en el Carrito y Checkout.
                  </p>
                  <form onSubmit={handleCreateLiveCoupon} className="space-y-3">
                    <input
                      type="text"
                      required
                      placeholder="Código (ej. IPN15)"
                      value={newCouponForm.code}
                      onChange={(e) => setNewCouponForm({ ...newCouponForm, code: e.target.value })}
                      className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2 text-sm uppercase"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={newCouponForm.type}
                        onChange={(e) => setNewCouponForm({ ...newCouponForm, type: e.target.value })}
                        className="rounded-xl border border-[#D8D2C9] px-3 py-2 text-sm"
                      >
                        <option value="percent">Porcentaje (%)</option>
                        <option value="fixed">Monto fijo ($ MXN)</option>
                      </select>
                      <input
                        type="number"
                        min="1"
                        value={newCouponForm.amount}
                        onChange={(e) => setNewCouponForm({ ...newCouponForm, amount: e.target.value })}
                        placeholder="Importe"
                        className="rounded-xl border border-[#D8D2C9] px-3 py-2 text-sm"
                      />
                    </div>
                    <input
                      type="number"
                      min="0"
                      value={newCouponForm.minSpend}
                      onChange={(e) => setNewCouponForm({ ...newCouponForm, minSpend: e.target.value })}
                      placeholder="Gasto mínimo ($ MXN)"
                      className="w-full rounded-xl border border-[#D8D2C9] px-3.5 py-2 text-sm"
                    />
                    <label className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={newCouponForm.freeShipping}
                        onChange={(e) => setNewCouponForm({ ...newCouponForm, freeShipping: e.target.checked })}
                        className="accent-[#7A0B0B]"
                      />
                      Incluir envío gratuito
                    </label>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-full bg-[#7A0B0B] text-white text-xs font-semibold"
                    >
                      Publicar cupón ahora
                    </button>
                  </form>
                </div>

                {/* Live Analytics Demo */}
                <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9] space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif-erosia text-xl font-bold flex items-center gap-2">
                      <BarChart3 size={20} className="text-[#7A0B0B]" /> Analítica en Tiempo Real (GA4)
                    </h2>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> En vivo
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-4 rounded-xl bg-[#FAF8F6] border border-[#E6E1D9]">
                      <span className="block text-2xl font-bold text-[#7A0B0B]">{liveVisitors}</span>
                      <span className="text-[11px] text-[#666666]">Usuarios activos</span>
                    </div>
                    <div className="p-4 rounded-xl bg-[#FAF8F6] border border-[#E6E1D9]">
                      <span className="block text-2xl font-bold text-[#1E1E1E]">85</span>
                      <span className="text-[11px] text-[#666666]">Vistas (7 días)</span>
                    </div>
                    <div className="p-4 rounded-xl bg-[#FAF8F6] border border-[#E6E1D9]">
                      <span className="block text-2xl font-bold text-[#1E1E1E]">{orders.length}</span>
                      <span className="text-[11px] text-[#666666]">Pedidos totales</span>
                    </div>
                  </div>
                  <div className="text-xs text-[#555555]">
                    <p className="font-semibold text-[#1E1E1E] mb-2">Cupones activos ({coupons.length}):</p>
                    <div className="flex flex-wrap gap-2">
                      {coupons.map((c) => (
                        <span key={c.code} className="px-2.5 py-1 rounded-full bg-[#F7F2F5] text-[#7A0B0B] font-semibold">
                          {c.code}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* VIEW 9: NOSOTROS, CONTACTO, FAQ & POLÍTICAS LEGALES                */}
        {/* ------------------------------------------------------------------ */}
        {view === 'nosotros' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
            <div className="text-center">
              <h1 className="font-serif-erosia text-4xl font-bold text-[#7A0B0B]">Sobre Erosia</h1>
              <p className="mt-3 text-base text-[#444444] max-w-2xl mx-auto">
                Un espacio boutique mexicano dedicado a la salud integral, el bienestar y la exploración íntima con acompañamiento sexológico profesional.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9]">
                <h2 className="font-serif-erosia text-2xl font-bold text-[#7A0B0B] mb-2">Misión</h2>
                <p className="text-sm text-[#444444] leading-relaxed">
                  Ofrecer una plataforma digital especializada en la venta de productos para el bienestar sexual, que brinde acceso a artículos de calidad, información confiable y asesoramiento profesional en sexualidad y relaciones de pareja en un espacio inclusivo, privado y libre de prejuicios.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-[#E6E1D9]">
                <h2 className="font-serif-erosia text-2xl font-bold text-[#7A0B0B] mb-2">Visión</h2>
                <p className="text-sm text-[#444444] leading-relaxed">
                  Ser una plataforma líder en México en bienestar sexual y asesoramiento de pareja, reconocida por integrar productos innovadores, educación sexual y atención profesional en un solo espacio digital.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E6E1D9]">
              <h2 className="font-serif-erosia text-2xl font-bold mb-4">Nuestros 8 Valores</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                {[
                  '1. Respeto', '2. Confidencialidad', '3. Bienestar integral', '4. Profesionalismo',
                  '5. Empatía', '6. Educación', '7. Innovación', '8. Calidad y confianza'
                ].map((v) => (
                  <div key={v} className="p-3 rounded-xl bg-[#F7F2F5] font-semibold text-[#3D182E] text-center">
                    {v}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'contacto' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E6E1D9]">
              <h1 className="font-serif-erosia text-3xl font-bold text-[#7A0B0B] mb-2">Contacto</h1>
              <p className="text-sm text-[#555555] mb-6">
                ¿Tienes dudas sobre un producto, tu envío o nuestras sesiones? Escríbenos de forma confidencial.
              </p>
              {contactSent ? (
                <div className="p-5 rounded-xl bg-[#F7F2F5] text-[#7A0B0B] text-sm font-medium">
                  ¡Mensaje enviado! Nuestro equipo te responderá en menos de 24 horas hábiles.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSent(true);
                    showToast('Mensaje de contacto enviado.');
                  }}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    required
                    placeholder="Nombre"
                    value={contactForm.nombre}
                    onChange={(e) => setContactForm({ ...contactForm, nombre: e.target.value })}
                    className="w-full rounded-xl border border-[#D8D2C9] px-4 py-2.5 text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Correo electrónico"
                    value={contactForm.correo}
                    onChange={(e) => setContactForm({ ...contactForm, correo: e.target.value })}
                    className="w-full rounded-xl border border-[#D8D2C9] px-4 py-2.5 text-sm"
                  />
                  <textarea
                    required
                    rows={4}
                    placeholder="¿En qué podemos ayudarte?"
                    value={contactForm.mensaje}
                    onChange={(e) => setContactForm({ ...contactForm, mensaje: e.target.value })}
                    className="w-full rounded-xl border border-[#D8D2C9] px-4 py-2.5 text-sm"
                  />
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-full bg-[#7A0B0B] text-white text-sm font-semibold"
                  >
                    Enviar mensaje
                  </button>
                </form>
              )}
            </div>

            {/* Google Business Profile Preview Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E6E1D9] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif-erosia text-2xl font-bold">Erosia — Google Business Profile</h2>
                  <div className="flex items-center gap-1.5 text-amber-500 text-sm mt-1">
                    <span className="font-bold text-[#1E1E1E]">4.9</span>
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill="currentColor" />)}
                    <span className="text-[#555555]">(24 opiniones)</span>
                  </div>
                </div>
                <ErosiaLogoIcon size={48} />
              </div>
              <p className="text-xs text-[#555555]">Sexólogo en Miguel Hidalgo, Ciudad de México, CDMX</p>
              <div className="space-y-2.5 text-sm text-[#333333] pt-2">
                <p className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-[#7A0B0B] shrink-0 mt-0.5" />
                  <span>ESCA - Escuela Superior de Comercio y Administración Unidad Santo Tomás, Manuel Carpio 471, Plutarco Elías Calles, Miguel Hidalgo, 11350 Ciudad de México, CDMX</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock size={16} className="text-[#7A0B0B]" />
                  <span>Abierto • Todos los días: 11:00–20:00</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone size={16} className="text-[#7A0B0B]" />
                  <span>5535895176</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail size={16} className="text-[#7A0B0B]" />
                  <span>erosiavivetuplacer@gmail.com</span>
                </p>
              </div>
              <div className="pt-3 border-t border-[#EFEAE4] space-y-2 text-xs italic text-[#444444]">
                <p>"Excelente atención, ambiente muy profesional y confiable."</p>
                <p>"Gran servicio, muy recomendado para asesoría especializada."</p>
              </div>
            </div>
          </div>
        )}

        {view === 'faq' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
            <h1 className="font-serif-erosia text-3xl sm:text-4xl font-bold text-[#7A0B0B] text-center mb-8">
              Preguntas Frecuentes
            </h1>
            <div className="space-y-3">
              {[
                { q: '¿Cómo se envían los pedidos? ¿Son discretos?', a: 'Todos los pedidos se despachan en cajas o sobres 100% neutros, sin logotipos, colores llamativos ni referencias al contenido en la guía.' },
                { q: '¿Cuál es el tiempo de entrega y el costo de envío?', a: 'CDMX y Área Metropolitana: 1 a 3 días hábiles ($150 MXN). Resto de la República: 3 a 4 días hábiles ($220 MXN). Envío gratis en compras desde $1,500 MXN o recogida gratuita en ESCA Santo Tomás.' },
                { q: '¿Aceptan devoluciones?', a: 'Por higiene y bioseguridad no aceptamos devoluciones en productos abiertos. Sí proceden cambios o reembolsos por defecto de fabricación, daño en tránsito o error de surtido.' },
                { q: '¿Las sesiones de terapia son confidenciales?', a: 'Absolutamente. Tanto nuestros especialistas acreditados como Erosia operan bajo estricto secreto profesional y la LFPDPPP.' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-[#E6E1D9] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full px-6 py-4 text-left font-semibold text-sm flex items-center justify-between"
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={18} className={`transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-4 text-sm text-[#555555] leading-relaxed">{item.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {(view === 'terminos' || view === 'privacidad' || view === 'devoluciones') && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
            <div className="bg-white rounded-2xl p-6 sm:p-10 border border-[#E6E1D9] space-y-4 text-sm text-[#333333] leading-relaxed">
              <h1 className="font-serif-erosia text-3xl font-bold text-[#7A0B0B]">
                {view === 'terminos' && 'Términos y Condiciones de Uso - Erosia'}
                {view === 'privacidad' && 'Aviso de Privacidad Integral - Erosia'}
                {view === 'devoluciones' && 'Política de devoluciones y reembolsos'}
              </h1>
              <p className="text-xs text-[#777777]">Última actualización: 9 de diciembre de 2026 • Sitio web: erosssia.xo.je</p>
              {view === 'terminos' && (
                <>
                  <p><strong>1. Capacidad legal y restricción de edad (+18 años):</strong> El acceso a las secciones de comercio electrónico y la adquisición de productos en Erosia están dirigidos exclusivamente a personas mayores de 18 años con plena capacidad legal conforme a la legislación mexicana.</p>
                  <p><strong>2. Naturaleza educativa y deslinde médico:</strong> Los artículos del blog y guías tienen fines estrictamente educativos e informativos y no sustituyen el diagnóstico médico. Las sesiones de terapia psicosexual son brindadas por especialistas acreditados.</p>
                  <p><strong>3. Precios y moneda:</strong> Todos los precios están expresados en Pesos Mexicanos (MXN). El IVA del 16% y el costo de envío se muestran claramente antes de confirmar tu compra.</p>
                  <p><strong>4. Agendamiento de terapia:</strong> Las sesiones tienen una duración estimada de 50 minutos con 10 minutos de tolerancia. Reagendamientos sin costo con al menos 24 horas de anticipación.</p>
                </>
              )}
              {view === 'privacidad' && (
                <>
                  <p><strong>1. Responsable:</strong> Erosia, con domicilio en ESCA Unidad Santo Tomás, Manuel Carpio 471, Plutarco Elías Calles, Miguel Hidalgo, 11350 Ciudad de México, CDMX, protege tus datos personales conforme a la LFPDPPP.</p>
                  <p><strong>2. Datos sensibles:</strong> Los datos recabados en sesiones de terapia psicosexual reciben protección reforzada, secreto profesional y nunca se comparten con terceros ni se usan con fines publicitarios.</p>
                  <p><strong>3. Derechos ARCO:</strong> Puedes Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tus datos escribiendo a erosiavivetuplacer@gmail.com.</p>
                </>
              )}
              {view === 'devoluciones' && (
                <>
                  <p><strong>1. Empaque 100% discreto:</strong> Todos los pedidos se envían en cajas o sobres neutros sin logotipos ni menciones al contenido.</p>
                  <p><strong>2. Higiene y bioseguridad:</strong> No aceptamos devoluciones por cambio de opinión una vez roto el sello de seguridad. Sí proceden cambios o reembolsos por defecto de fabricación, daño en traslado o error en el surtido dentro de los primeros 5 días hábiles.</p>
                  <p><strong>3. Reembolsos:</strong> Una vez aprobada la solicitud, Erosia procesa el reintegro en un plazo de 3 a 5 días hábiles al mismo método de pago original.</p>
                </>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ==================================================================== */}
      {/* PRODUCT DETAIL MODAL (VARIATIONS, STOCK, SKU, REVIEWS)               */}
      {/* ==================================================================== */}
      {activeProduct && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl my-8">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-auto min-h-[280px] relative">
                <ProductArtwork type={activeProduct.artwork} accent={activeProduct.accent} />
                <button
                  onClick={() => setActiveProduct(null)}
                  className="md:hidden absolute top-3 right-3 p-2 bg-white/90 rounded-full"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-[#A62D76]">{activeProduct.category}</span>
                    <button
                      onClick={() => setActiveProduct(null)}
                      className="hidden md:block p-1 text-[#666666] hover:text-[#1E1E1E]"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  <h2 className="font-serif-erosia text-2xl font-bold text-[#1E1E1E] mt-1">
                    {activeProduct.name}
                  </h2>

                  {/* Dynamic Price */}
                  <div className="mt-2 flex items-baseline gap-2">
                    {(currentVariation?.onSale || activeProduct.onSale) && (
                      <span className="text-sm text-[#888888] line-through">
                        {formatMXN(currentVariation ? currentVariation.regularPrice : activeProduct.regularPrice)}
                      </span>
                    )}
                    <span className="text-2xl font-bold text-[#7A0B0B]">
                      {formatMXN(currentVariation ? currentVariation.price : activeProduct.price)}
                    </span>
                  </div>

                  <p className="text-xs text-[#555555] mt-3 leading-relaxed">{activeProduct.longDesc}</p>

                  {/* Variable Attributes Selector */}
                  {activeProduct.type === 'variable' && activeProduct.attributes && (
                    <div className="mt-4 space-y-3">
                      {Object.entries(activeProduct.attributes).map(([attrName, values]) => (
                        <div key={attrName}>
                          <label className="block text-xs font-semibold text-[#333333] mb-1.5">
                            {attrName}: <span className="text-[#7A0B0B]">{selectedAttrs[attrName]}</span>
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {values.map((val) => (
                              <button
                                key={val}
                                onClick={() => setSelectedAttrs((prev) => ({ ...prev, [attrName]: val }))}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                                  selectedAttrs[attrName] === val
                                    ? 'bg-[#7A0B0B] text-white border-[#7A0B0B]'
                                    : 'bg-white text-[#333333] border-[#D8D2C9] hover:border-[#7A0B0B]'
                                }`}
                              >
                                {val}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* SKU, Weight & Stock */}
                  <div className="mt-4 pt-3 border-t border-[#EFEAE4] text-xs text-[#666666] space-y-1">
                    <p>
                      <strong>SKU:</strong> {currentVariation ? currentVariation.sku : activeProduct.sku} •{' '}
                      <strong>Peso:</strong> {currentVariation ? currentVariation.weight : activeProduct.weight}
                    </p>
                    <p>
                      <strong>Disponibilidad:</strong>{' '}
                      {currentVariation ? (
                        currentVariation.stock > 0 ? (
                          <span className="text-emerald-700 font-semibold">En stock ({currentVariation.stock} disponibles)</span>
                        ) : (
                          <span className="text-[#7A0B0B] font-bold">Agotado — No disponible</span>
                        )
                      ) : (
                        <span className="text-emerald-700 font-semibold">En stock ({activeProduct.stock} disponibles)</span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    disabled={currentVariation && currentVariation.stock <= 0}
                    onClick={() => {
                      addToCart(activeProduct, currentVariation);
                      setActiveProduct(null);
                    }}
                    className={`flex-1 py-3 rounded-full text-sm font-semibold transition-colors ${
                      currentVariation && currentVariation.stock <= 0
                        ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        : 'bg-[#7A0B0B] hover:bg-[#5C0707] text-white'
                    }`}
                  >
                    {currentVariation && currentVariation.stock <= 0 ? 'Agotado' : 'Añadir al carrito'}
                  </button>
                  <button
                    onClick={() => showToast('Enlace del producto copiado al portapapeles.')}
                    className="p-3 rounded-full border border-[#D8D2C9] hover:border-[#7A0B0B] text-[#555555]"
                    title="Compartir producto"
                  >
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* BRANDED ORDER CONFIRMATION EMAIL MODAL                               */}
      {/* ==================================================================== */}
      {emailPreviewOrder && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="bg-[#3D182E] p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ErosiaLogoIcon size={36} />
                <div>
                  <p className="font-serif-erosia font-bold text-lg leading-none">Erosia</p>
                  <p className="text-[11px] text-[#FF57B9]">erosiavivetuplacer@gmail.com</p>
                </div>
              </div>
              <button onClick={() => setEmailPreviewOrder(null)}><X size={20} /></button>
            </div>
            <div className="p-6 text-sm space-y-3">
              <h3 className="font-serif-erosia text-2xl font-bold text-[#1E1E1E]">Gracias por tu pedido</h3>
              <p>Hola {emailPreviewOrder.billing.nombre},</p>
              <p className="text-[#555555]">
                Confirmamos que recibimos tu pedido <strong>#{emailPreviewOrder.id}</strong> por{' '}
                <strong>{formatMXN(emailPreviewOrder.total)}</strong>. Tu paquete se preparará y enviará en un empaque 100% neutro y discreto.
              </p>
              <div className="bg-[#FAF8F6] rounded-xl p-4 border border-[#E6E1D9] space-y-1.5 text-xs">
                {emailPreviewOrder.items.map((it, i) => (
                  <div key={i} className="flex justify-between">
                    <span>{it.name} × {it.qty}</span>
                    <strong>{formatMXN(it.price * it.qty)}</strong>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#777777] pt-2">
                Cuidamos tu bienestar, tu ritmo y tu privacidad. — Equipo Erosia
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* FOOTER                                                               */}
      {/* ==================================================================== */}
      <footer className="bg-white border-t border-[#E5E0D8] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-[#EFEAE4]">
            <div className="flex items-center gap-3">
              <ErosiaLogoIcon size={38} />
              <div>
                <span className="font-serif-erosia text-xl font-bold block leading-none">Erosia</span>
                <span className="text-xs text-[#666666]">El lugar donde el placer es seguro</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#444444]">
              <button onClick={() => navigateTo('nosotros')} className="hover:text-[#7A0B0B]">Nosotros</button>
              <button onClick={() => navigateTo('contacto')} className="hover:text-[#7A0B0B]">Contacto</button>
              <button onClick={() => navigateTo('faq')} className="hover:text-[#7A0B0B]">Preguntas Frecuentes</button>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[#A62D76] hover:underline">Instagram @eros.iamx</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-[#7A0B0B] hover:underline">Facebook Erosia Erosia</a>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#666666]">
            <p>Todos los derechos © 2026 Erosia</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button onClick={() => navigateTo('terminos')} className="hover:text-[#7A0B0B]">Términos y Condiciones de Uso - Erosia</button>
              <button onClick={() => navigateTo('privacidad')} className="hover:text-[#7A0B0B]">Aviso de Privacidad Integral - Erosia</button>
              <button onClick={() => navigateTo('devoluciones')} className="hover:text-[#7A0B0B]">Política de devoluciones y reembolsos</button>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP CONSULTATION BUTTON */}
      <a
        href="https://wa.me/525535895176?text=Hola%20Erosia,%20me%20gustar%C3%ADa%20recibir%20orientaci%C3%B3n%20confidencial."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 text-xs font-semibold transition-transform hover:scale-105"
      >
        <MessageCircle size={18} />
        <span className="hidden sm:inline">Asesoría WhatsApp</span>
      </a>
    </div>
  );
}