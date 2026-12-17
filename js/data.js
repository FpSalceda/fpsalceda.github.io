/* ============================================================
   CFP Ntra. Sra. de la Salceda — Datos del sitio
   Edita aquí los contenidos principales de la web.
   ============================================================ */

const CENTRO = {
  nombre: "CFP Ntra. Sra. de la Salceda",
  nombreLargo: "Centro de Formación Profesional Nuestra Señora de la Salceda",
  localidad: "Las Torres de Cotillas · Murcia",
  direccion: "C/ Mayor, 21 · 30565 Las Torres de Cotillas (Murcia)",
  direccionMaps: "Calle Mayor, 21, 30565 Las Torres de Cotillas, Murcia",
  email: "30008947@murciaeduca.es", // correo corporativo del centro
  emailSecretaria: "matricula.fpsalceda@gmail.com", // correo de secretaría
  telefono: "968 627 319",
  whatsapp: { numero: "+34 601 25 93 93", url: "https://wa.me/34601259393" },
  redes: {
    instagram: "https://instagram.com/cfpsalceda",
    facebook: "https://facebook.com/cfpsalceda",
  },
  webOficial: "https://www.murciaeduca.es/cfpntrasradelasalceda/sitio/",
};

/* ---------- Ciclos formativos ---------- */
const CICLOS = [
  {
    id: "gestion-administrativa",
    nombre: "Gestión Administrativa",
    tipo: "Grado Medio",
    duracion: "2 cursos académicos (2000 horas)",
    descripcion:
      "El Ciclo Formativo de Grado Medio en Gestión Administrativa forma a profesionales capaces de desempeñar funciones de gestión y administración en cualquier tipo de empresa o entidad.",
    competencias: [
      "Gestionar la contabilidad, el archivo documental, la recepción y la atención al cliente.",
      "Realizar gestiones administrativas relacionadas con la documentación interna y externa de la empresa.",
      "Organizar, gestionar y supervisar los recursos humanos, materiales y financieros de la empresa.",
      "Aplicar normas de calidad y prevención de riesgos laborales.",
    ],
    modulos: {
      curso1: [
        ["Comunicación empresarial y atención al cliente", 135],
        ["Operaciones administrativas de compra-venta", 175],
        ["Empresa y Administración", 105],
        ["Tratamiento informático de la información", 280],
        ["Técnica contable", 135],
        ["Inglés profesional (GM)", 70],
        ["Itinerario personal para la empleabilidad I", 90],
        ["Digitalización aplicada a los sectores productivos", 30],
      ],
      curso2: [
        ["Operaciones administrativas de recursos humanos", 165],
        ["Tratamiento de la documentación contable", 165],
        ["Empresa en el aula", 215],
        ["Operaciones auxiliares de gestión de tesorería", 165],
        ["Itinerario personal para la empleabilidad II", 50],
        ["Inglés profesional II (GM)", 60],
        ["Proyecto intermodular", 50],
        ["Sostenibilidad aplicada al sistema productivo", 30],
        ["Módulo optativo", 80],
      ],
    },
    salidas: [
      "Empleado administrativo en empresas de todos los sectores",
      "Técnico en atención al cliente y administración",
      "Auxiliar de archivo y documentación",
    ],
    requisitos: "Graduado en ESO o equivalente. Prueba de acceso para mayores de 18 años sin titulación.",
    continuidad: "Continuar a Grado Superior (ASIR, ADE, etc.)",
  },
  {
    id: "cuidados-auxiliares-enfermeria",
    nombre: "Cuidados Auxiliares de Enfermería",
    tipo: "Grado Medio",
    duracion: "2 cursos académicos (1400 horas)",
    descripcion:
      "Este ciclo formativo prepara a los alumnos para trabajar como técnicos en cuidados auxiliares de enfermería, prestando atención básica a pacientes en hospitales, residencias y centros de salud.",
    competencias: [
      "Prestar atención y cuidados básicos a personas en situación de dependencia.",
      "Colaborar en la atención psicosocial y sociocultural de las personas.",
      "Participar en la organización de los recursos sanitarios y sociosanitarios.",
      "Aplicar normas de higiene, prevención de riesgos y medidas de seguridad.",
    ],
    modulos: {
      curso1: [
        ["Operaciones administrativas y documentación sanitaria", 65],
        ["Técnicas básicas de enfermería", 350],
        ["Higiene del medio hospitalario y limpieza de material", 155],
        ["Promoción de la salud y apoyo psicológico al paciente", 130],
        ["Técnicas de ayuda odontológica/estomatológica", 130],
        ["Relaciones en el equipo de trabajo", 65],
        ["Formación y orientación laboral", 65],
      ],
      curso2: [
        ["Formación en centros de trabajo", 440],
      ],
    },
    salidas: [
      "Técnico en cuidados auxiliares de enfermería en hospitales",
      "Auxiliar de enfermería en residencias de mayores",
      "Cuidador en centros sociosanitarios",
      "Ayudante en servicios de urgencias y hospitalización",
    ],
    requisitos: "Graduado en ESO o equivalente. Prueba de acceso para mayores de 18 años sin titulación.",
    continuidad: "Continuar a Grado Superior (Dietética, Laboratorio, etc.)",
  },
  {
    id: "servicios-administrativos",
    nombre: "Servicios Administrativos",
    tipo: "FP Básica",
    duracion: "2 cursos académicos",
    descripcion:
      "FP Básica orientada a formar en las tareas administrativas más elementales: archivo, clasificación, recepción y apoyo en gestión documental.",
    competencias: [
      "Organizar y clasificar documentación en archivos físicos y digitales.",
      "Atender llamadas y visitas en entornos profesionales.",
      "Apoyar en la preparación de correspondencia y documentos sencillos.",
      "Aplicar normas de higiene, seguridad y sostenibilidad.",
    ],
    modulos: {
      curso1: [
        ["Tratamiento informático de datos", 300],
        ["Técnicas administrativas básicas", 260],
        ["Atención al cliente", 75],
        ["Ciencias aplicadas I", 140],
        ["Comunicación y sociedad I", 140],
        ["Tutoría", 30],
        ["Itinerario personal para la empleabilidad", 55],
      ],
      curso2: [
        ["Aplicaciones básicas de ofimática", 310],
        ["Archivo y comunicación", 200],
        ["Preparación de pedidos y venta de productos", 150],
        ["Ciencias aplicadas II", 130],
        ["Comunicación y sociedad II", 130],
        ["Tutoría", 30],
        ["Proyecto intermodular de aprendizaje colaborativo", 50],
      ],
    },
    salidas: [
      "Auxiliar de oficina y secretaría",
      "Recepcionista y telefonista en oficinas",
      "Auxiliar de archivo y documentación",
    ],
    requisitos:
      "Tener 15 años o cumplirlos durante el año natural en curso. Haber cursado el primer ciclo de ESO.",
    continuidad: "Acceso a FP de Grado Medio (Gestión Administrativa)",
  },
  {
    id: "informatica-oficina",
    nombre: "Informática de Oficina",
    tipo: "FP Básica",
    duracion: "2 cursos académicos",
    descripcion:
      "La FP Básica en Informática de Oficina es una formación adaptada para jóvenes de 15 a 17 años que quieren iniciarse en el uso de herramientas informáticas en entornos profesionales.",
    competencias: [
      "Manejar procesadores de texto, hojas de cálculo y presentaciones digitales.",
      "Organizar archivos y documentos en soporte informático.",
      "Comunicarse correctamente en entornos de oficina.",
      "Aplicar normas de prevención de riesgos y seguridad informática.",
    ],
    modulos: {
      curso1: [
        ["Montaje y mantenimiento de sistemas y componentes informáticos", 375],
        ["Operaciones auxiliares para la configuración y la explotación", 260],
        ["Ciencias aplicadas I", 140],
        ["Comunicación y sociedad I", 140],
        ["Tutoría", 30],
        ["Itinerario personal para la empleabilidad", 55],
      ],
      curso2: [
        ["Ofimática y archivo de documentos", 350],
        ["Instalación y mantenimiento de redes para transmisión de datos", 310],
        ["Ciencias aplicadas II", 130],
        ["Comunicación y sociedad II", 130],
        ["Tutoría", 30],
        ["Proyecto intermodular de aprendizaje colaborativo", 50],
      ],
    },
    salidas: [
      "Operador de ordenadores en oficinas y despachos",
      "Auxiliar de oficina y secretaría",
      "Auxiliar de archivo y documentación",
    ],
    requisitos:
      "Tener 15 años o cumplirlos durante el año natural en curso. Haber cursado el primer ciclo de ESO.",
    continuidad: "Acceso a FP de Grado Medio (Gestión Administrativa, Informática, etc.)",
  },
  {
    id: "alojamiento-lavanderia",
    nombre: "Alojamiento y Lavandería",
    tipo: "FP Básica",
    duracion: "2 cursos académicos",
    descripcion:
      "FP Básica especializada en el sector turístico y de hostelería, formando en la preparación de habitaciones, servicio de lavandería y atención al cliente.",
    competencias: [
      "Preparar y mantener habitaciones en establecimientos de alojamiento.",
      "Realizar tareas de lavandería y planchado de textiles.",
      "Atender al cliente con cordialidad y profesionalidad.",
      "Aplicar normas de higiene, seguridad y sostenibilidad.",
    ],
    modulos: {
      curso1: [
        ["Materiales y productos textiles", 115],
        ["Lavado y secado de ropa", 185],
        ["Planchado y embolsado de ropa", 185],
        ["Preparación y montaje de materiales para colectividades y catering", 150],
        ["Ciencias aplicadas I", 140],
        ["Comunicación y sociedad I", 140],
        ["Tutoría", 30],
        ["Itinerario personal para la empleabilidad", 55],
      ],
      curso2: [
        ["Puesta a punto de habitaciones y zonas comunes en alojamiento", 275],
        ["Atención al cliente", 75],
        ["Lavandería y mantenimiento de lencería en el alojamiento", 310],
        ["Ciencias aplicadas II", 130],
        ["Comunicación y sociedad II", 130],
        ["Tutoría", 30],
        ["Proyecto intermodular de aprendizaje colaborativo", 55],
      ],
    },
    salidas: [
      "Auxiliar de habitaciones en hoteles y hostales",
      "Operario de lavandería en establecimientos turísticos",
      "Ayudante de alojamiento en campings y albergues",
    ],
    requisitos:
      "Tener 15 años o cumplirlos durante el año natural en curso. Haber cursado el primer ciclo de ESO.",
    continuidad: "Acceso a FP de Grado Medio (Turismo, Hostelería, etc.)",
  },
];

/* ---------- Secretaría ---------- */
const URL_SEC = "https://www.murciaeduca.es/cfpntrasradelasalceda/sitio/index.cgi?wid_seccion=12&wid_item=53";
const UPLOAD = "https://www.murciaeduca.es/cfpntrasradelasalceda/sitio/upload/";

const SECRETARIA = {
  horario: "De 9:00 a 14:00 de lunes a viernes",
  notaCertificados:
    "Solicitud de documentos y/o certificaciones académicas: enviando un correo electrónico a {email}, indicando el tipo de certificación y DNI y/o NIE del interesado/a.",
  infoRelevante: {
    texto:
      "Información relevante de matrículas: convalidaciones de módulos profesionales, solicitud de convocatoria extraordinaria, anulación de matrícula del curso por inasistencia, pérdida de evaluación continua por faltas de asistencia, número máximo de matrículas en ciclos formativos de Formación Profesional, renuncia a la matrícula a instancia del interesado y renuncia a la convocatoria de módulos profesionales.",
    url: URL_SEC,
  },
  documentos: [
    {
      grupo: "Matrícula",
      items: [
        { nombre: "Impreso de matrícula del curso 2026/27 (todas las enseñanzas)", url: URL_SEC },
        { nombre: "Documentación necesaria para la matriculación", url: UPLOAD + "DOCUMENTACION_NECESARIA_MATRICULACION.pdf" },
        { nombre: "Renuncia a la matrícula a instancia del interesado · Anexo II (Grado Medio)", url: UPLOAD + "ANEXO_II._RENUNCIA_A_LA_MATRICULA._GM.pdf" },
        { nombre: "Renuncia a la matrícula a instancia del interesado · Anexo VI (FP Básica)", url: UPLOAD + "ANEXO_VI._RENUNCIA_A_LA_MATRICULA._GB..pdf" },
        { nombre: "Renuncia al banco de libros (FP Básica)", url: UPLOAD + "Renuncia_banco_libros.pdf" },
      ],
    },
    {
      grupo: "Evaluación y convocatorias",
      items: [
        { nombre: "Solicitud de convocatoria extraordinaria · Anexo I", url: UPLOAD + "Anexo_I_solicitud_Convocatoria_extraordinaria_para_modulos_profesionales_de_titulaciones_de_FP.pdf" },
        { nombre: "Renuncia a la convocatoria de módulos profesionales · Anexo III", url: UPLOAD + "ANEXO_III._RENUNCIA_A_LA_CONVOCATORIA.pdf" },
        { nombre: "Pérdida de evaluación continua", url: UPLOAD + "PERDIDA_EVALUACION_CONTINUA.pdf" },
        { nombre: "Pérdida de matrícula por inasistencia", url: UPLOAD + "PERDIDA_DE_MATRICULA_POR_INASISTENCIA.pdf" },
      ],
    },
    {
      grupo: "Convalidaciones y títulos",
      items: [
        { nombre: "Solicitud de convalidación de módulos profesionales · Anexo V", url: UPLOAD + "ANEXO_I_CONVALIDACIONES_1.pdf" },
        { nombre: "Solicitud de títulos CFGM", url: UPLOAD + "Solicitud_Titulo_Tecnico_Grado_Medio.pdf" },
        { nombre: "Instrucciones para la solicitud de títulos", url: UPLOAD + "INSTRUCCIONES_SOLICITUD_TITULO.pdf" },
      ],
    },
    {
      grupo: "Justificantes",
      items: [
        { nombre: "Justificante de faltas", url: UPLOAD + "JUSTIFICANTES_DE_FALTAS.docx" },
        { nombre: "Justificante de retrasos", url: UPLOAD + "RETRASOS.docx" },
        { nombre: "Justificante de salidas extraordinarias", url: UPLOAD + "PARTE_DE_SALIDA_EXTRAORDINARIA.docx" },
      ],
    },
  ],
  notaCita: "Para trámites presenciales se recomienda pedir cita previa por email o teléfono.",
};

/* ---------- Horario y calendario ---------- */
const HORARIO = {
  intro: "Jornada continua de mañana. El centro abre sus puertas a las 8:00 y las cierra a las 14:00.",
  horas: [
    { hora: "1ª hora", franja: "8:00 – 8:55" },
    { hora: "2ª hora", franja: "8:55 – 9:50" },
    { hora: "3ª hora", franja: "9:50 – 10:45" },
    { hora: "Recreo", franja: "10:45 – 11:15" },
    { hora: "4ª hora", franja: "11:15 – 12:10" },
    { hora: "5ª hora", franja: "12:10 – 13:05" },
    { hora: "6ª hora", franja: "13:05 – 14:00" },
  ],
  calendarioUrl: "https://docs.google.com/spreadsheets/d/1h7fRIVXrwkEpizuSKF5jkEmcTN9h4TxD/edit",
  calendarioPdfUrl: "./documentos/calendario-escolar-2026-27.pdf",
  calendario: [
    { evento: "Inicio del curso 2026-2027", fecha: "Septiembre 2026" },
    { evento: "Navidad (vacaciones)", fecha: "22 dic 2026 – 6 ene 2027" },
    { evento: "Semana Santa (vacaciones)", fecha: "Marzo-abril 2027" },
    { evento: "Periodo de FCT (prácticas)", fecha: "2º trimestre" },
    { evento: "Fin de curso y evaluación final", fecha: "Junio 2027" },
  ],
};

/* ---------- Libros de texto (texto original de la web oficial) ---------- */
const LIBROS = {
  intro:
    "Los libros de texto son del centro y se entregan como préstamo al alumnado. Aquí tienes el listado oficial del curso y las normas de uso y conservación del banco de libros.",
  listadoUrl: "https://docs.google.com/spreadsheets/d/1-DwRph4dCdZr5hiI9Jg9eGgH4YAuqw83KUwyNpE16lo/edit",
  normasIntro: "Normas de uso y conservación",
  normas: [
    "Los libros pertenecen al centro y se entregan como préstamo.",
    "El alumno es el responsable del lote de libros que se le entrega.",
    "Es obligatorio, por parte del alumno, <strong>forrar los libros</strong> con plástico transparente para su mejor conservación.",
    "Tras ser forrados, el tutor/a pondrá una pegatina blanca en el exterior del libro con los datos identificativos del alumno y el curso. En ningún caso, el alumno escribirá su nombre en el libro, siempre se hará sobre la pegatina.",
    "Los libros <strong>no pueden ser subrayados</strong> con lápiz. No está permitido tampoco usar otro tipo de material como bolígrafo, rotulador, marcador, etc.",
  ],
  deterioroIntro: "Se considera mal uso o deterioro del libro de texto:",
  deterioro: [
    "Realizar ejercicios en el propio libro",
    "Escribir palabras y mensajes en cualquier formato",
    "Hacer dibujos o poner pegatinas",
    "Doblar las hojas para marcar los temas",
    "Ensuciar las páginas con cualquier producto",
    "Romper, arrugar o mojar cualquier hoja del libro",
    "Utilizar el libro sin forrar",
  ],
  normasFinal: [
    "El deterioro de materiales por mala utilización o la pérdida de los mismos, supondrá la <strong>reposición económica del material deteriorado o perdido por parte de sus padres o representantes legales.</strong>",
    "El incumplimiento de estas normas sobre uso y conservación de los libros de texto supondrá la aplicación de la <strong><em>medida correctora correspondiente de las faltas contra las normas de convivencia de los Centros Escolares de la Región de Murcia recogidas en los Arts. 30, 33 y 35 del Decreto 16/2016 de Convivencia Escolar.</em></strong>",
    "<strong><em>Una vez finalizado el curso académico los libros deberán ser devueltos al centro educativo. Si un alumno abandonase antes de la finalización del curso o cursara baja, los libros deberán ser devueltos de inmediato.</em></strong>",
    "Será recomendable el uso de agenda para realizar todo tipo de anotaciones que anteriormente se hacían en el libro.",
  ],
};

/* ---------- Encuestas de evaluación ---------- */
const URL_ENCUESTAS_DIRECTIVO =
  "https://www.murciaeduca.es/cfpntrasradelasalceda/sitio/index.cgi?wid_seccion=1&wid_item=104";

const ENCUESTAS = [
  {
    grupo: "Alumnado",
    items: [
      { nombre: "Sobre el centro", url: "https://forms.gle/wb2s21ahSB3reZNz8" },
      { nombre: "Sobre el equipo directivo", url: "https://forms.gle/wPxhrM5Jwu1JiuTM7" },
      { nombre: "Sobre tutores y tutoría", url: "https://forms.gle/AYUmguuAQV6zmwqY8" },
      { nombre: "Sobre los profesores y la práctica docente", url: "https://forms.gle/b2AedqQq7qvA2fBD9" },
      { nombre: "Sobre la FCT y prácticas en empresas", url: "https://forms.gle/2URN7a22BV1X5FT39" },
    ],
  },
  {
    grupo: "Familias",
    items: [
      { nombre: "Sobre el centro", url: "https://forms.gle/NGHJcCDaUqvZcjN58" },
      { nombre: "Sobre el equipo directivo", url: "https://forms.gle/H8gUEyNzqQmCojB57" },
      { nombre: "Sobre tutores y tutoría", url: "https://forms.gle/wFQHes9GojRC2XfM9" },
    ],
  },
  {
    grupo: "Empresas e instituciones",
    items: [{ nombre: "Sobre la FCT y prácticas", url: "https://forms.gle/DbKqkJeptfbvJVFB7" }],
  },
  {
    grupo: "Profesorado y equipo directivo",
    oculto: true,
    items: [
      { nombre: "Para el equipo directivo: sobre tutores y tutoría", url: "https://forms.gle/gTtjMY4DqaaQ5Euv7" },
      { nombre: "Para el profesorado: sobre la programación didáctica", url: "https://forms.gle/h8xSXLdpKmVdqJLTA" },
      { nombre: "Para el profesorado: sobre la tutoría", url: "https://forms.gle/cwCDUtpvAcBioHTi7" },
      { nombre: "Para el profesorado: sobre el equipo directivo", url: "https://forms.gle/Niu4cLYQ5Dp6LRgK7" },
      { nombre: "Para tutores: sobre la tutoría", url: "https://forms.gle/Tz8fk1S8Aoc8MR6i7" },
    ],
  },
];

/* ---------- Centro (nueva sección) ---------- */
const CENTRO_INFO = {
  identidad: [
    "En el C.F.P. Ntra. Sra. de la Salceda se potencia una educación integral, individualizada y activa, mediante la cual pretendemos relacionar el saber con la vida cotidiana y el futuro profesional, utilizando los avances pedagógicos e incorporando las nuevas tecnologías a la educación. Para ello se procura realizar un seguimiento personalizado del alumno, estableciendo una estrecha relación entre el profesorado (especialmente los tutores), los alumnos y sus familias.",
    "Nuestro contenido educador está impregnado del espíritu de compromiso y colaboración como elemento que unifica y esclarece toda la educación en sus múltiples formas: física, intelectual, profesional, social, cívica y moral.",
    "Como respuesta a la realidad social, deseamos fomentar en nuestros alumnos los valores de Solidaridad y Libertad, con una formación en actitudes para la comunicación, el diálogo, el respeto y la tolerancia motivándoles a que fortalezcan su voluntad y autoestima.",
    "Apostamos por hombres y mujeres independientes, responsables, dialogantes, solidarios, tolerantes, capaces de valorar el esfuerzo. Todo ello dentro de un clima de libertad y respeto.",
  ],
  objetivos: [
    "Conseguir que el alumno adquiera una formación profesional suficiente habilitándolo para desempeñar una profesión de manera eficaz, sabiendo desenvolverse ante las posibles controversias que le puedan surgir en su puesto de trabajo.",
    "Que el alumno adquiera una formación integral de su persona, fomentando en él valores tales como: tolerancia, solidaridad, responsabilidad, compromiso… Valores que fomenten su desarrollo como individuo y le ayuden a afrontar los retos que presenta la sociedad actual.",
  ],
  documentos: [
    { nombre: "Programación General Anual (P.G.A.)", url: "./documentos/pga-26-27.pdf" },
    { nombre: "Proyecto Educativo de Centro (P.E.C.)", url: "./documentos/pec-26-27.pdf" },
    { nombre: "Plan de Convivencia", url: "./documentos/plan-de-convivencia-26-27.pdf" },
    { nombre: "Plan de Formación de Emergencias (Plan de Contingencia)", url: "./documentos/plan-de-formacion-de-emergencias-26-27.pdf" },
    { nombre: "Proyecto Curricular", url: "./documentos/proyecto-curricular-fp-26-27.pdf" },
    { nombre: "Plan de Absentismo Escolar (PRAE)", url: "./documentos/prae-26-27.pdf" },
    { nombre: "Programaciones didácticas 2026-2027", url: "./documentos/programaciones-didacticas-2026-27.pdf" },
    { nombre: "Normas de Organización y Funcionamiento del Centro (NOFC)", url: "./documentos/nofc-26-27.pdf" },
  ],
  equipoDirectivo: [
    { cargo: "Dirección", detalle: "Dirección del centro" },
    { cargo: "Jefatura de Estudios", detalle: "Organización académica y horarios" },
    { cargo: "Secretaría", detalle: "Gestión administrativa y atención a familias" },
  ],
};

/* ---------- Banner lateral (home) ---------- */
const SIDE_LINKS = [
  { label: "Mirador", url: "https://mirador.murciaeduca.es/", img: "./images/logo-mirador.png", external: true },
  {
    label: "Llegarás alto",
    url: "https://llegarasalto.com/ofertafp/oferta/familias",
    img: "./images/logo-llegaras.png",
    external: true,
  },
  {
    label: "Fondo Social Europeo",
    url: "https://european-social-fund-plus.ec.europa.eu/es",
    img: "./images/icono-fse.svg",
    external: true,
  },
];

/* ---------- Banner estacional ---------- */
const ESTACIONES = [
  { id: 1, nombre: "Otoño", foto: "./images/estaciones/otono.jpg", posicion: "center 40%" },
  { id: 2, nombre: "Invierno", foto: "./images/estaciones/invierno.jpg", posicion: "center 35%" },
  { id: 3, nombre: "Primavera", foto: "./images/estaciones/primavera.jpg", posicion: "center 45%" },
  { id: 4, nombre: "Verano", foto: "./images/estaciones/verano.jpg", posicion: "center 60%" },
  { id: 5, nombre: "Navidad", foto: "./images/estaciones/navidad.jpg", posicion: "center 74%" },
];

/* ---------- Noticias (respaldo; la fuente viva es noticias.json) ---------- */
const NOTICIAS_DEFAULT = [
  {
    id: "matricula-2026",
    titulo: "Matrícula abierta para el curso 2026-2027",
    resumen:
      "Ya puedes solicitar plaza en nuestros ciclos de Grado Medio y FP Básica. Atención personalizada para familias y alumnado nuevo.",
    contenido:
      "El periodo de admisión y matriculación para el curso 2026-2027 ya está abierto.\n\nOfrecemos cinco ciclos formativos: dos de Grado Medio (Gestión Administrativa y Cuidados Auxiliares de Enfermería) y tres de FP Básica (Servicios Administrativos, Informática de Oficina y Alojamiento y Lavandería).\n\nPara más información, contacta con Secretaría o visita la sección de Estudios impartidos.",
    categoria: "Admisión",
    fecha: "2026-09-15",
  },
  {
    id: "convenio-hospital",
    titulo: "Nuevo convenio de prácticas con el Hospital Comarcal",
    resumen:
      "El alumnado de Cuidados Auxiliares de Enfermería realizará sus prácticas en el Hospital Comarcal gracias al nuevo convenio de colaboración.",
    contenido:
      "Nuestros alumnos de Cuidados Auxiliares de Enfermería realizarán sus prácticas en el Hospital Comarcal gracias al nuevo convenio de colaboración.\n\nEste acuerdo refuerza la Formación en Centros de Trabajo (FCT), una de las señas de identidad del centro, con más de 20 empresas colaboradoras en la comarca.",
    categoria: "FCT",
    fecha: "2026-09-01",
  },
  {
    id: "puertas-abiertas",
    titulo: "Jornada de puertas abiertas",
    resumen:
      "Ven a conocernos: visita nuestras aulas, habla con el profesorado y descubre por qué más de 200 familias confían en nosotros cada año.",
    contenido:
      "Ven a conocernos: visita nuestras aulas, habla con el profesorado y descubre por qué más de 200 familias confían en nosotros cada año.\n\nDurante la jornada se presentarán todos los ciclos formativos, los proyectos de aula-empresa y las salidas profesionales de cada titulación.",
    categoria: "Centro",
    fecha: "2026-06-10",
  },
  {
    id: "fp-basica-alojamiento",
    titulo: "Nueva FP Básica: Alojamiento y Lavandería",
    resumen:
      "Este curso inauguramos un nuevo ciclo de FP Básica orientado al sector turístico y de hostelería, con prácticas en hoteles de la comarca.",
    contenido:
      "Este curso inauguramos un nuevo ciclo de FP Básica orientado al sector turístico y de hostelería, con prácticas en hoteles de la comarca.\n\nLa FP Básica de Alojamiento y Lavandería forma en la preparación de habitaciones, el servicio de lavandería y la atención al cliente, con salida directa al sector turístico.",
    categoria: "Estudios",
    fecha: "2026-05-20",
  },
  {
    id: "becas-2026",
    titulo: "Becas y ayudas disponibles para el próximo curso",
    resumen:
      "Información sobre becas del Ministerio de Educación y ayudas de la Comunidad Autónoma para el alumnado de FP.",
    contenido:
      "Ya están disponibles las convocatorias de becas y ayudas para el próximo curso.\n\nNuestra enseñanza es oficial y gratuita al ser un centro concertado, y además el alumnado puede optar a becas del Ministerio de Educación y ayudas complementarias de la Región de Murcia.\n\nSecretaría te ayudará con toda la documentación necesaria.",
    categoria: "Secretaría",
    fecha: "2026-04-28",
  },
  {
    id: "fin-curso-2526",
    titulo: "Acto de fin de curso y graduación 2025-2026",
    resumen:
      "Celebramos la graduación del alumnado de 2º de Grado Medio y FP Básica con familias, profesorado y empresas colaboradoras.",
    contenido:
      "Celebramos la graduación del alumnado de 2º de Grado Medio y FP Básica con familias, profesorado y empresas colaboradoras.\n\nUn curso más, nuestros titulados salen al mundo laboral con formación práctica y experiencia real en empresas de la comarca.",
    categoria: "Centro",
    fecha: "2026-06-20",
  },
];

/* ---------- Credenciales del panel de noticias (SHA-256, sin cambios) ---------- */
const ADMIN_HASH_EMAIL = "90e970b5e9976d12eb50cc263a6e7ad4bc679a15fdbd991fa2d3176152a29b1a";
const ADMIN_HASH_PASS = "2c7ea3218fc8af35c86519b4110805a71ad388c9feed58aabbbba02afa90278b";
