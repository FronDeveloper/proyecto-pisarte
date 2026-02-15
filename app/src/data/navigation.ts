import type { NavItem } from '@/types';

export const megaMenuData: NavItem[] = [
  {
    label: 'HOMBRE',
    href: '/hombre',
    megaMenu: [
      {
        title: 'CATEGORÍAS',
        items: [
          { label: 'Tennis', href: '/hombre/tennis' },
          { label: 'Zapatos Formales', href: '/hombre/formal' },
          { label: 'Botas', href: '/hombre/botas' },
          { label: 'Sandalias', href: '/hombre/sandalias' },
          { label: 'Mocasines', href: '/hombre/mocasin' },
          { label: 'Deportivo', href: '/hombre/deportivo' },
        ],
      },
      {
        title: 'COLECCIONES',
        items: [
          { label: 'Urban Pro', href: '/coleccion/urban-pro' },
          { label: 'Executive Line', href: '/coleccion/executive-line' },
          { label: 'Sport Performance', href: '/coleccion/sport-performance' },
          { label: 'Weekend Casual', href: '/coleccion/weekend-casual' },
        ],
      },
      {
        title: 'DESTACADOS',
        items: [
          { label: 'Nuevos Lanzamientos', href: '/hombre?nuevos=true' },
          { label: 'Más Vendidos', href: '/hombre?bestsellers=true' },
          { label: 'Outlet Hombre', href: '/descuentos/hombre' },
          { label: 'Lookbook', href: '/lookbook/hombre' },
        ],
      },
    ],
  },
  {
    label: 'MUJER',
    href: '/mujer',
    megaMenu: [
      {
        title: 'CATEGORÍAS',
        items: [
          { label: 'Tacones', href: '/mujer/tacones' },
          { label: 'Flats', href: '/mujer/flats' },
          { label: 'Tennis', href: '/mujer/tennis' },
          { label: 'Botas', href: '/mujer/botas' },
          { label: 'Sandalias', href: '/mujer/sandalias' },
          { label: 'Zapatillas', href: '/mujer/zapatillas' },
        ],
      },
      {
        title: 'COLECCIONES',
        items: [
          { label: 'Elegance Collection', href: '/coleccion/elegance-collection' },
          { label: 'Comfort Plus', href: '/coleccion/comfort-plus' },
          { label: 'Night Out', href: '/coleccion/night-out' },
          { label: 'Office Chic', href: '/coleccion/office-chic' },
        ],
      },
      {
        title: 'DESTACADOS',
        items: [
          { label: 'Tendencias 2024', href: '/mujer?tendencias=true' },
          { label: 'Edición Limitada', href: '/mujer?limitada=true' },
          { label: 'Outlet Mujer', href: '/descuentos/mujer' },
          { label: 'Guía de Tallas', href: '/guia-tallas' },
        ],
      },
    ],
  },
  {
    label: 'ACCESORIOS',
    href: '/accesorios',
    megaMenu: [
      {
        title: 'PARA ÉL',
        items: [
          { label: 'Cinturones', href: '/accesorios/cinturones' },
          { label: 'Carteras', href: '/accesorios/carteras' },
          { label: 'Gorras', href: '/accesorios/gorras' },
          { label: 'Medias', href: '/accesorios/medias' },
          { label: 'Plantillas', href: '/accesorios/plantillas' },
          { label: 'Kits de cuidado', href: '/accesorios/kits-cuidado' },
        ],
      },
      {
        title: 'PARA ELLA',
        items: [
          { label: 'Bolsos', href: '/accesorios/bolsos' },
          { label: 'Bufandas', href: '/accesorios/bufandas' },
          { label: 'Accesorios para el cabello', href: '/accesorios/cabello' },
          { label: 'Joyería minimalista', href: '/accesorios/joyeria' },
        ],
      },
      {
        title: 'UNISEX',
        items: [
          { label: 'Lentes de sol', href: '/accesorios/lentes' },
          { label: 'Relojes', href: '/accesorios/relojes' },
          { label: 'Mochilas', href: '/accesorios/mochilas' },
          { label: 'Perfumes', href: '/accesorios/perfumes' },
          { label: 'Tarjetas de regalo', href: '/accesorios/gift-cards' },
        ],
      },
    ],
  },
  {
    label: 'DESCUENTOS',
    href: '/descuentos',
    children: [
      { label: 'Hasta 30% OFF', href: '/descuentos?max=30', description: 'Descuentos en seleccionados' },
      { label: 'Hasta 50% OFF', href: '/descuentos?max=50', description: 'Grandes ofertas de temporada' },
      { label: 'Outlet', href: '/outlet', description: 'Precios irresistibles todo el año' },
      { label: 'Liquidación', href: '/liquidacion', description: 'Últimas unidades' },
    ],
  },
  {
    label: 'NOVEDADES',
    href: '/novedades',
    children: [
      { label: 'Nuevos ingresos', href: '/novedades', description: 'Lo último esta semana' },
      { label: 'Próximos lanzamientos', href: '/proximamente', description: 'Reserva lo nuevo' },
      { label: 'Back in stock', href: '/back-in-stock', description: 'Los favoritos regresan' },
    ],
  },
];

export const footerNavigation = {
  shop: [
    { label: 'Hombre', href: '/hombre' },
    { label: 'Mujer', href: '/mujer' },
    { label: 'Accesorios', href: '/accesorios' },
    { label: 'Novedades', href: '/novedades' },
    { label: 'Descuentos', href: '/descuentos' },
  ],
  help: [
    { label: 'Contacto', href: '/contacto' },
    { label: 'Preguntas Frecuentes', href: '/faq' },
    { label: 'Envíos y Devoluciones', href: '/envios-devoluciones' },
    { label: 'Guía de Tallas', href: '/guia-tallas' },
    { label: 'Rastrear Pedido', href: '/rastrear' },
  ],
  company: [
    { label: 'Sobre Nosotros', href: '/nosotros' },
    { label: 'Carreras', href: '/carreras' },
    { label: 'Sostenibilidad', href: '/sostenibilidad' },
    { label: 'Prensa', href: '/prensa' },
  ],
  legal: [
    { label: 'Términos y Condiciones', href: '/terminos' },
    { label: 'Política de Privacidad', href: '/privacidad' },
    { label: 'Política de Cookies', href: '/cookies' },
  ],
};
