export interface MenuItem {
  texto: string;
  href?: string;
  style?: string;
  submenu?: MenuItem[];
  
}

export const menuItems: MenuItem[] = [
  {
    texto: "¿Quienes Somos?",
    style:
      "text-letras font-medium px-2 py-3 inline-block transition duration-300 group-hover:text-menu group-hover:border-b-2 border-bordes",
    submenu: [
      {
        texto: "Misión y Visión",
        href: "/misionyvision",
      },
      {
        texto: "Nuestros Valores",
        href: "/nuestrosvalores",
      },
      {
        texto: "Video Institucional",
        href: "/videoinstitucional",
      },
    ],
  },
  {
    texto: "Liceo Aytue",
    style:
      "text-white font-medium px-2 py-3 inline-block transition duration-300 group-hover:text-menu group-hover:border-b-2 border-red-500",
    submenu: [
      {
        texto: "Equipo Aytue",
        href: "/equipoaytue",
      },
      {
        texto: "Historia",
        href: "/historia",
      },
      {
        texto: "Emblemas",
        href: "/emblemas",
      },
      {
        texto: "Curriculum Vitae",
        href: "/cv",
      },
      {
        texto: "Contacto",
        href: "/contacto",
      },
    ],
  },
  {
    texto: "PEI",
    style:
      "text-white font-medium px-2 py-3 inline-block transition duration-300 group-hover:text-menu group-hover:border-b-2 border-red-500",
    href: "public/pdf/PEI.pdf",
  },
  {
    texto: "Reglamento",
    style:
      "text-white font-medium px-2 py-3 inline-block transition duration-300 group-hover:text-menu group-hover:border-b-2 border-red-500",
    submenu: [
      {
        texto: "Manual de Convivencia Escolar",
        href: "public/pdf/ManualConvivencia.pdf",
      },
      {
        texto: "Reglamento de Evaluación",
        href: "public/pdf/REGLAMENTOEVALUACIÓN.pdf",
      },
      {
        texto: "RICE",
        href: "public/pdf/RICE.pdf",
      },
      {
        texto: "Marco Normativo Para Empleados Públicos",
        href: "public/pdf/marco-normativo-empleados-publicos.pdf",
      },
    ],
  },
  {
    texto: "Sello Tecnológico",
    style:
      "text-white font-medium px-2 py-3 inline-block transition duration-300 group-hover:text-menu group-hover:border-b-2 border-red-500",
    submenu: [
      {
        texto: "Misión y Visión",
        href: "/servicios/diseno-web",
      },
      {
        texto: "Nuestros Valores",
        href: "/servicios/seo",
      },
      {
        texto: "Video Institucional",
        href: "/servicios/marketing",
      },
    ],
  },
  {
    texto: "Niveles Educacionales",
    style:
      "text-white font-medium px-2 py-3 inline-block transition duration-300 group-hover:text-menu group-hover:border-b-1 border-red-500",
    submenu: [
      {
        texto: "Educación Parvularia",
        submenu: [
          { texto: "Pre-Kínder A",},
          { texto: "Pre-Kínder B",},
          { texto: "Kinder A",},
          { texto: "Kinder B",},
        ],
      },
      {
        texto: "Educación Básica",
        submenu: [
          { texto: "1º A",},
          { texto: "1º B",},
          { texto: "2º A",},
          { texto: "2º B",},
          { texto: "3º A",},
          { texto: "3º B",},
          { texto: "4º A",},
          { texto: "4º B",},
          { texto: "5º A",},
          { texto: "5º B",},
          { texto: "6º A",},
          { texto: "6º B",},
        ],
      },
      {
        texto: "Educación Media",
        submenu: [
          { texto: "7º A",},
          { texto: "7º B",},
          { texto: "8º A",},
          { texto: "8º B",},
          { texto: "1º Medio A",},
          { texto: "1º Medio B",},
          { texto: "2º Medio A",},
          { texto: "2º Medio B",},
          { texto: "3º Medio HC",},
          { texto: "3º Medio TP",},
          { texto: "4º Medio HC",},
          { texto: "4º Medio TP",},
        ],
      },
      {
        texto: "Educación Adulta",
        submenu: [
          { texto: "1º y 2º Medio",},
          { texto: "3º y 4º Medio",},
        ],
      },
    ],
  },
  {
    texto: "Técnico Profesional",
    style:
      "text-white font-medium px-2 py-3 inline-block transition duration-300 group-hover:text-menu group-hover:border-b-2 border-red-500",
    submenu: [
      {
        texto: "Conectividad y Redes",
        href: "/servicios/diseno-web",
      },
      {
        texto: "Infraestructura Disponible para TP",
        href: "/servicios/seo",
      },
      {
        texto: "Salidas Pedagógicas de la Especialidad",
        href: "/servicios/marketing",
      },
      {
        texto: "Convenio Interinstitucional IFR, Universidad de los Lagos",
        href: "/servicios/marketing",
      },
    ],
  },
];
