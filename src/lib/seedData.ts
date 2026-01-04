import { Listing, User } from './types';

export const SEED_LISTINGS: Listing[] = [
  {
    id: 'namu-waterfalls',
    slug: 'cataratas-namu',
    title: 'Cataratas Namú',
    category: 'cataratas',
    tags: ['naturaleza', 'pozas', 'nadar', 'familiar', 'fotografía'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'Platanares',
      lat: 9.19194,
      lng: -83.56637,
      meetingPointText: 'Entrada principal en carretera a Platanares, coordinar con el guía'
    },
    heroImage: 'https://i.postimg.cc/hvg5S0kv/imagen-2026-01-04-104135814.png',
    gallery: [
      'https://i.postimg.cc/hvg5S0kv/imagen-2026-01-04-104135814.png',
      'https://i.postimg.cc/MpXrKHFH/imagen-2026-01-04-104215233.png'
    ],
    summary: 'Descubre una de las joyas escondidas de Pérez Zeledón: pozas cristalinas perfectas para nadar rodeadas de naturaleza virgen.',
    description: 'Las Cataratas Namú son un tesoro natural que pocos conocen. Este paraíso escondido ofrece múltiples pozas de agua cristalina donde puedes nadar y refrescarte mientras disfrutas de un entorno selvático impresionante. El sendero es accesible para familias, y la recompensa al final vale cada paso. Ideal para quienes buscan escapar del turismo masivo y conectar con la naturaleza auténtica de la Zona Sur.',
    durationHours: 3,
    difficulty: 'Fácil',
    capacity: 12,
    priceCRC: {
      basePerPerson: 15000,
      fees: 1500,
      includes: ['Guía local bilingüe', 'Seguro de accidente', 'Entrada al sendero']
    },
    amenities: ['Guía incluido', 'Área de picnic', 'Parqueo', 'Baños'],
    whatToBring: ['Traje de baño', 'Toalla', 'Zapatos para agua', 'Protector solar biodegradable', 'Snacks'],
    rules: ['No dejar basura', 'Respetar la flora y fauna', 'No usar bloqueador químico cerca del agua'],
    safety: ['El sendero puede estar resbaladizo', 'Supervisión constante de niños en el agua', 'Seguir instrucciones del guía'],
    cancellationPolicy: 'Flexible',
    host: {
      id: 'host-1',
      name: 'Carlos Rodríguez',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: true,
      responseTimeHours: 2
    },
    reviews: [
      {
        id: 'r1',
        userId: 'u1',
        userName: 'María González',
        userAvatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-15',
        rating: 5,
        text: '¡Increíble experiencia! Las pozas son hermosas y el agua está perfecta. Carlos es un excelente guía que conoce cada rincón. Perfecto para ir en familia.'
      },
      {
        id: 'r2',
        userId: 'u2',
        userName: 'Roberto Martínez',
        userAvatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-10',
        rating: 5,
        text: 'Un lugar mágico que no aparece en las guías turísticas. Vale totalmente la pena. Recomendado 100%.'
      }
    ],
    curatedScore: 9.5,
    availability: {
      blockedDates: ['2026-01-15', '2026-01-16']
    }
  },
  {
    id: 'eco-chontales',
    slug: 'eco-chontales-waterfall',
    title: 'Eco Chontales Waterfall',
    category: 'cataratas',
    tags: ['catarata', 'sendero', 'naturaleza', 'fotografía', 'accesible'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'Cajón',
      lat: 9.3625672,
      lng: -83.8458511,
      meetingPointText: 'Entrada Eco Chontales, horario 8:00 am a 4:00 pm'
    },
    heroImage: 'https://i.postimg.cc/pV4m16Ms/imagen-2026-01-04-104804065.png',
    gallery: [
      'https://i.postimg.cc/pV4m16Ms/imagen-2026-01-04-104804065.png'
    ],
    summary: 'Sendero bien mantenido de 700 metros que te lleva a una impresionante catarata. Perfecto para principiantes.',
    description: 'Eco Chontales ofrece una experiencia accesible y bien organizada. El sendero de 700 metros está en excelente estado, con señalización clara y barandas de seguridad donde se necesita. La catarata al final es espectacular, con una caída impresionante rodeada de vegetación exuberante. Este lugar demuestra que el turismo puede ser sostenible: la familia propietaria mantiene el sitio impecable y cuida cada detalle. Ideal para quienes quieren naturaleza sin aventuras extremas.',
    durationHours: 2,
    difficulty: 'Fácil',
    capacity: 20,
    priceCRC: {
      basePerPerson: 4000,
      fees: 0,
      includes: ['Entrada al sendero', 'Acceso a la catarata', 'Área de picnic']
    },
    amenities: ['Sendero marcado', 'Baños', 'Rancho para descanso', 'Parqueo'],
    whatToBring: ['Zapatos cómodos', 'Agua', 'Cámara', 'Repelente'],
    rules: ['Horario: 8:00 am - 4:00 pm', 'No nadar en la poza principal', 'Mantener el sendero limpio'],
    safety: ['Sendero con barandas en zonas críticas', 'No acercarse demasiado al borde', 'Evitar en días de lluvia fuerte'],
    cancellationPolicy: 'Flexible',
    host: {
      id: 'host-2',
      name: 'Familia Chaves',
      avatar: 'https://images.pexels.com/photos/1374510/pexels-photo-1374510.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: true,
      responseTimeHours: 4
    },
    reviews: [
      {
        id: 'r3',
        userId: 'u3',
        userName: 'Ana Solís',
        userAvatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-20',
        rating: 5,
        text: 'Perfecto para ir con niños. El sendero es fácil y seguro. La catarata es hermosa y el lugar muy limpio.'
      },
      {
        id: 'r4',
        userId: 'u4',
        userName: 'Jorge Herrera',
        userAvatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-18',
        rating: 4,
        text: 'Excelente relación precio-valor. Recomendado para principiantes en senderismo.'
      }
    ],
    curatedScore: 8.8,
    availability: {
      blockedDates: []
    }
  },
  {
    id: 'cloudbridge',
    slug: 'cloudbridge-nature-preserve',
    title: 'Cloudbridge Nature Preserve',
    category: 'reservas-naturales',
    tags: ['reserva', 'aves', 'senderos', 'reforestación', 'educativo'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'San Gerardo de Rivas',
      lat: 9.47216,
      lng: -83.57753,
      meetingPointText: 'Entrada Cloudbridge, 6 km antes de San Gerardo de Rivas'
    },
    heroImage: 'https://i.postimg.cc/FKwtQ3Fv/imagen-2026-01-04-104003171.png',
    gallery: [
      'https://i.postimg.cc/FKwtQ3Fv/imagen-2026-01-04-104003171.png',
      'https://i.postimg.cc/kXq09nC8/imagen-2026-01-04-104043518.png'
    ],
    summary: 'Reserva natural dedicada a la reforestación con senderos impresionantes, observación de aves y vistas espectaculares.',
    description: 'Cloudbridge es mucho más que una reserva: es un proyecto de amor por la naturaleza. Durante 25 años, voluntarios han reforestado 160 hectáreas, plantando más de 80,000 árboles nativos. Los senderos te llevan desde bosque secundario hasta bosque nuboso primario, con oportunidades increíbles para ver aves, monos, y flora única. La entrada es GRATUITA (donaciones bienvenidas), demostrando que la conservación puede ser accesible. Si buscas una experiencia auténtica, educativa y con impacto positivo, este es tu lugar.',
    durationHours: 4,
    difficulty: 'Media',
    capacity: 15,
    priceCRC: {
      basePerPerson: 0,
      fees: 0,
      includes: ['Acceso a senderos', 'Mapa del área', 'Información sobre el proyecto']
    },
    amenities: ['Senderos marcados', 'Miradores', 'Área de descanso', 'Información educativa'],
    whatToBring: ['Botas de montaña', 'Binoculares', 'Cámara', 'Agua', 'Impermeable', 'Guía de aves'],
    rules: ['Donaciones voluntarias apoyando la reforestación', 'No salirse de los senderos', 'No alimentar animales', 'Llevar tu basura de vuelta'],
    safety: ['Senderos pueden ser lodosos', 'Clima cambiante en montaña', 'Llevar capas de ropa'],
    cancellationPolicy: 'Flexible',
    host: {
      id: 'host-3',
      name: 'Cloudbridge Team',
      avatar: 'https://images.pexels.com/photos/1661546/pexels-photo-1661546.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: true,
      responseTimeHours: 12
    },
    reviews: [
      {
        id: 'r5',
        userId: 'u5',
        userName: 'Laura Ramírez',
        userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-22',
        rating: 5,
        text: 'Un proyecto inspirador. Los senderos son hermosos y saber que estás apoyando la reforestación hace la experiencia aún mejor.'
      },
      {
        id: 'r6',
        userId: 'u6',
        userName: 'David Chen',
        userAvatar: 'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-19',
        rating: 5,
        text: 'Amazing birdwatching! Vimos tucanes, colibríes y tantas especies. El bosque nuboso es mágico.'
      }
    ],
    curatedScore: 9.7,
    availability: {
      blockedDates: []
    }
  },
  {
    id: 'mirador-valle',
    slug: 'mirador-del-valle',
    title: 'Mirador del Valle',
    category: 'miradores',
    tags: ['mirador', 'amanecer', 'fotografía', 'vista', 'corto'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'San Gerardo de Rivas',
      lat: 9.47771,
      lng: -83.57192,
      meetingPointText: 'Inicio del sendero cerca de Cloudbridge, estacionamiento disponible'
    },
    heroImage: 'https://i.postimg.cc/85GHWztW/imagen-2026-01-04-104352402.png',
    gallery: [
      'https://i.postimg.cc/85GHWztW/imagen-2026-01-04-104352402.png',
      'https://i.postimg.cc/nhs0f5X2/imagen-2026-01-04-104326916.png'
    ],
    summary: 'Caminata corta a un mirador espectacular. Perfecto para amaneceres que no olvidarás.',
    description: 'Si solo tienes tiempo para una cosa en San Gerardo, que sea este mirador al amanecer. En 30-40 minutos de caminata llegas a un punto donde el Valle del General se despliega ante ti como un mar de nubes. Cuando el sol empieza a salir, los colores transforman el paisaje en algo casi irreal. No necesitas ser atleta: el sendero es accesible y la recompensa es inmensa. Muchos lo combinan con desayuno en los lodges cercanos. Un must para fotógrafos y amantes de la naturaleza.',
    durationHours: 1.5,
    difficulty: 'Fácil',
    capacity: 25,
    priceCRC: {
      basePerPerson: 0,
      fees: 0,
      includes: ['Acceso al sendero']
    },
    amenities: ['Sendero marcado', 'Plataforma de observación'],
    whatToBring: ['Linterna (si vas antes del amanecer)', 'Cámara', 'Abrigo (puede hacer frío)', 'Termo con café'],
    rules: ['Respetar la tranquilidad del lugar', 'No dejar basura', 'Evitar ruidos fuertes'],
    safety: ['Ir con luz o esperar el amanecer', 'El sendero puede estar resbaladizo temprano', 'No acercarse al borde del mirador'],
    cancellationPolicy: 'Flexible',
    host: {
      id: 'host-4',
      name: 'Comunidad San Gerardo',
      avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: true,
      responseTimeHours: 6
    },
    reviews: [
      {
        id: 'r7',
        userId: 'u7',
        userName: 'Patricia Vega',
        userAvatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-21',
        rating: 5,
        text: 'El amanecer más hermoso que he visto. Valió la pena madrugar. Las nubes abajo y las montañas alrededor... sin palabras.'
      },
      {
        id: 'r8',
        userId: 'u8',
        userName: 'Tomás Jiménez',
        userAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-17',
        rating: 5,
        text: 'Fácil acceso y vistas increíbles. Recomiendo llegar 30 minutos antes del amanecer.'
      }
    ],
    curatedScore: 9.3,
    availability: {
      blockedDates: []
    }
  },
  {
    id: 'catarata-caldera',
    slug: 'catarata-caldera',
    title: 'Catarata Caldera',
    category: 'cataratas',
    tags: ['catarata', 'fotografía', 'naturaleza', 'popular'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'San Gerardo de Rivas',
      lat: 9.46604,
      lng: -83.56802,
      meetingPointText: 'Entrada en camino principal de San Gerardo, señalización visible'
    },
    heroImage: 'https://i.postimg.cc/5276d4H8/imagen-2026-01-04-105305709.png',
    gallery: [
      'https://i.postimg.cc/5276d4H8/imagen-2026-01-04-105305709.png'
    ],
    summary: 'Catarata impresionante y fotogénica en el corazón de San Gerardo. Sendero corto y accesible.',
    description: 'La Catarata Caldera es de esos lugares que ves y piensas "esto no puede ser real". La caída de agua es poderosa y el entorno selvático la hace perfecta para fotografía. El sendero es relativamente corto (unos 20 minutos) pero con un par de secciones que requieren atención. Una vez allí, el sonido del agua y la frescura del ambiente te desconectan del mundo. Es popular entre locales y visitantes, así que considera visitarla temprano para evitar multitudes. Un clásico de San Gerardo.',
    durationHours: 1.5,
    difficulty: 'Fácil',
    capacity: 15,
    priceCRC: {
      basePerPerson: 3000,
      fees: 0,
      includes: ['Entrada al sendero']
    },
    amenities: ['Sendero marcado', 'Área de observación'],
    whatToBring: ['Zapatos con buen agarre', 'Cámara impermeable', 'Agua'],
    rules: ['No nadar (corriente fuerte)', 'Respetar señalización', 'No dejar basura'],
    safety: ['No acercarse demasiado a la caída', 'Rocas resbaladizas', 'Supervisar niños constantemente'],
    cancellationPolicy: 'Flexible',
    host: {
      id: 'host-5',
      name: 'Ecoturismo San Gerardo',
      avatar: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: true,
      responseTimeHours: 3
    },
    reviews: [
      {
        id: 'r9',
        userId: 'u9',
        userName: 'Gabriela Mora',
        userAvatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-23',
        rating: 5,
        text: 'Impresionante. Las fotos no le hacen justicia. El sendero es fácil y la catarata es espectacular.'
      },
      {
        id: 'r10',
        userId: 'u10',
        userName: 'Luis Salazar',
        userAvatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-16',
        rating: 4,
        text: 'Muy bonita, aunque había bastante gente cuando fuimos. Recomiendo ir temprano.'
      }
    ],
    curatedScore: 8.5,
    availability: {
      blockedDates: []
    }
  },
  {
    id: 'los-chespiritos',
    slug: 'los-chespiritos',
    title: 'Los Chespiritos',
    category: 'miradores',
    tags: ['secreto', 'local', 'picnic', 'familiar', 'tranquilo'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'San Gerardo de Rivas',
      lat: 9.46851,
      lng: -83.57426,
      meetingPointText: 'Punto marcado en camino a Cloudbridge, preguntar a locales'
    },
    heroImage: 'https://i.postimg.cc/xjv8jyJj/imagen-2026-01-04-105354784.png',
    gallery: [
      'https://i.postimg.cc/xjv8jyJj/imagen-2026-01-04-105354784.png',
      'https://i.postimg.cc/7LJPFg8M/imagen-2026-01-04-105425791.png'
    ],
    summary: 'Un punto "secreto" perfecto para picnic con vistas hermosas. Conocido solo por locales.',
    description: 'Los Chespiritos es de esos lugares que solo conoces si alguien te cuenta. No está en mapas turísticos ni tiene señales llamativas, pero los que viven aquí saben que es un spot perfecto para desconectar. Un claro en el bosque con vistas al valle, ideal para un picnic tranquilo, leer un libro, o simplemente estar. No hay nada comercial: solo naturaleza, paz y un sentimiento de haber descubierto algo especial. Pregunta a los locales cómo llegar, forma parte de la experiencia.',
    durationHours: 2,
    difficulty: 'Fácil',
    capacity: 8,
    priceCRC: {
      basePerPerson: 0,
      fees: 0,
      includes: []
    },
    amenities: ['Vista panorámica', 'Área abierta para picnic'],
    whatToBring: ['Manta para picnic', 'Comida y bebidas', 'Libro o juegos', 'Cámara', 'Tu basura de vuelta'],
    rules: ['Llevar toda tu basura', 'Respetar la tranquilidad', 'No hacer fogatas'],
    safety: ['Acceso puede ser confuso, mejor con local o GPS', 'Avisar a alguien dónde vas'],
    cancellationPolicy: 'Flexible',
    host: {
      id: 'host-6',
      name: 'Don Miguel (Local)',
      avatar: 'https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: false,
      responseTimeHours: 24
    },
    reviews: [
      {
        id: 'r11',
        userId: 'u11',
        userName: 'Sofía Vargas',
        userAvatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-14',
        rating: 5,
        text: 'Un lugar mágico fuera del radar turístico. Perfecto para desconectar y disfrutar la naturaleza en silencio.'
      }
    ],
    curatedScore: 8.0,
    availability: {
      blockedDates: []
    }
  },
  {
    id: 'km4-quetzal',
    slug: 'km4-el-quetzal',
    title: 'KM 4 El Quetzal',
    category: 'aves',
    tags: ['quetzal', 'aves', 'madrugada', 'fotografía', 'premium'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'San Gerardo de Rivas',
      lat: 9.46154,
      lng: -83.57741,
      meetingPointText: 'Kilómetro 4 camino a San Gerardo, salida antes del amanecer'
    },
    heroImage: 'https://i.postimg.cc/pdLVdftn/imagen-2026-01-04-103752618.png',
    gallery: [
      'https://i.postimg.cc/pdLVdftn/imagen-2026-01-04-103752618.png',
      'https://i.postimg.cc/WzGc8zv1/imagen-2026-01-04-103913969.png'
    ],
    summary: 'Avistamiento de quetzales en su hábitat natural. Experiencia única al amanecer con guía experto.',
    description: 'El quetzal, ave sagrada de los mayas y símbolo de libertad, vive en los bosques nubosos de San Gerardo. Esta experiencia te lleva al KM 4, uno de los mejores puntos para avistarlos, con un guía que conoce sus hábitos y ubicaciones. Salimos antes del amanecer (los quetzales son más activos temprano) y caminamos en silencio hasta los árboles de aguacatillo, su alimento favorito. Ver un quetzal macho con su cola iridiscente brillando con la luz de la mañana es un momento que no olvidarás. Para amantes de aves y fotógrafos de naturaleza.',
    durationHours: 3,
    difficulty: 'Fácil',
    capacity: 6,
    priceCRC: {
      basePerPerson: 25000,
      fees: 2000,
      includes: ['Guía ornitólogo experto', 'Telescopio terrestre', 'Café y snack matinal', 'Transporte desde San Isidro (opcional)']
    },
    amenities: ['Guía especializado', 'Equipo de observación', 'Snack incluido'],
    whatToBring: ['Binoculares propios si tienes', 'Cámara con buen zoom', 'Ropa abrigada y oscura', 'Linterna', 'Silencio y paciencia'],
    rules: ['Salida 5:30 am puntual', 'Mantener silencio absoluto', 'No usar flash', 'Seguir instrucciones del guía'],
    safety: ['Madrugar es esencial', 'Puede hacer frío', 'Sendero puede estar lodoso'],
    cancellationPolicy: 'Moderada',
    host: {
      id: 'host-7',
      name: 'Adrián Solano - Ornitólogo',
      avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: true,
      responseTimeHours: 6
    },
    reviews: [
      {
        id: 'r12',
        userId: 'u12',
        userName: 'Michael Stevens',
        userAvatar: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-20',
        rating: 5,
        text: 'Increíble. Vimos 3 quetzales, incluyendo un macho espectacular. Adrián es un guía excepcional. Worth every colón!'
      },
      {
        id: 'r13',
        userId: 'u13',
        userName: 'Carmen Elizondo',
        userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-12',
        rating: 5,
        text: 'Una experiencia inolvidable. Madrugar valió cada segundo. El conocimiento de Adrián sobre las aves es impresionante.'
      }
    ],
    curatedScore: 9.8,
    availability: {
      blockedDates: ['2026-01-10', '2026-01-11', '2026-01-20']
    }
  },
  {
    id: 'km3-jilguero',
    slug: 'km3-el-jilguero',
    title: 'KM 3 El Jilguero',
    category: 'aves',
    tags: ['aves', 'observación', 'corto', 'educativo'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'San Gerardo de Rivas',
      lat: 9.47023,
      lng: -83.57395,
      meetingPointText: 'Kilómetro 3 camino a San Gerardo, estacionamiento disponible'
    },
    heroImage: 'https://i.postimg.cc/PxcWtbPf/imagen-2026-01-04-104952831.png',
    gallery: [
      'https://i.postimg.cc/PxcWtbPf/imagen-2026-01-04-104952831.png',
      'https://i.postimg.cc/Z5VybPMs/imagen-2026-01-04-105144510.png'
    ],
    summary: 'Caminata corta perfecta para observación de aves variadas. Ideal para principiantes en birdwatching.',
    description: 'Si quieres iniciarte en la observación de aves, El Jilguero es perfecto. Este punto en el KM 3 es conocido por su diversidad: colibríes, tangaras, tucanes, trogones y decenas de especies más frecuentan la zona. La caminata es corta y relajada, con paradas estratégicas donde el guía explica comportamientos y ayuda a identificar especies. No necesitas ser experto ni madrugar extremadamente: es una experiencia accesible que te abre las puertas al fascinante mundo de las aves tropicales.',
    durationHours: 2.5,
    difficulty: 'Fácil',
    capacity: 10,
    priceCRC: {
      basePerPerson: 12000,
      fees: 1000,
      includes: ['Guía naturalista', 'Lista de especies avistadas', 'Café de bienvenida']
    },
    amenities: ['Guía incluido', 'Mirador de aves', 'Área de descanso'],
    whatToBring: ['Binoculares', 'Guía de aves si tienes', 'Cámara', 'Libreta para apuntes'],
    rules: ['Movimientos lentos y silenciosos', 'No usar ropa de colores brillantes', 'Respetar el espacio de las aves'],
    safety: ['Sendero fácil y seguro', 'Puede ser resbaladizo si llovió'],
    cancellationPolicy: 'Flexible',
    host: {
      id: 'host-8',
      name: 'Natalia Campos',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: true,
      responseTimeHours: 4
    },
    reviews: [
      {
        id: 'r14',
        userId: 'u14',
        userName: 'Fernando Rojas',
        userAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-19',
        rating: 5,
        text: 'Perfecto para principiantes. Natalia tiene un ojo increíble para detectar aves. Vimos más de 20 especies.'
      },
      {
        id: 'r15',
        userId: 'u15',
        userName: 'Isabella Cruz',
        userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-15',
        rating: 4,
        text: 'Muy educativo y relajado. Ideal si no quieres caminatas largas pero amas la naturaleza.'
      }
    ],
    curatedScore: 8.4,
    availability: {
      blockedDates: []
    }
  },
  {
    id: 'los-cusingos',
    slug: 'los-cusingos-bird-sanctuary',
    title: 'Los Cusingos Bird Sanctuary',
    category: 'aves',
    tags: ['aves', 'historia', 'museo', 'educativo', 'familiar'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'Quizarrá',
      lat: 9.35664,
      lng: -83.60518,
      meetingPointText: 'Entrada Refugio Los Cusingos, Quizarrá'
    },
    heroImage: 'https://i.postimg.cc/cLYwmNgS/imagen-2026-01-04-104621725.png',
    gallery: [
      'https://i.postimg.cc/cLYwmNgS/imagen-2026-01-04-104621725.png',
      'https://i.postimg.cc/cCr88qyt/imagen-2026-01-04-104645519.png'
    ],
    summary: 'Refugio histórico de aves y antigua casa del Dr. Skutch. Combina observación de aves con historia natural.',
    description: 'Los Cusingos fue el hogar del Dr. Alexander Skutch, ornitólogo legendario que dedicó su vida al estudio de las aves tropicales. Hoy es un refugio protegido donde puedes caminar por los senderos que él mismo recorría, ver aves en comederos estratégicos, y visitar su casa convertida en museo. Es una experiencia única que combina naturaleza, historia y educación. Perfecto para familias: los niños se fascinan con los comederos de colibríes mientras aprenden sobre conservación. Un lugar con alma e historia.',
    durationHours: 3,
    difficulty: 'Fácil',
    capacity: 20,
    priceCRC: {
      basePerPerson: 8000,
      fees: 0,
      includes: ['Entrada al refugio', 'Tour guiado por la casa-museo', 'Acceso a senderos y comederos']
    },
    amenities: ['Museo', 'Senderos marcados', 'Comederos de aves', 'Área de picnic', 'Baños'],
    whatToBring: ['Binoculares', 'Cámara', 'Cuaderno si te interesa aprender', 'Agua'],
    rules: ['Respetar el museo y exhibiciones', 'No alimentar aves por tu cuenta', 'Mantener limpio el refugio'],
    safety: ['Senderos fáciles y seguros', 'Ideal para todas las edades'],
    cancellationPolicy: 'Flexible',
    host: {
      id: 'host-9',
      name: 'Centro Científico Tropical',
      avatar: 'https://images.pexels.com/photos/1661546/pexels-photo-1661546.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: true,
      responseTimeHours: 8
    },
    reviews: [
      {
        id: 'r16',
        userId: 'u16',
        userName: 'Ricardo Arias',
        userAvatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-18',
        rating: 5,
        text: 'Una joya. La historia del Dr. Skutch es fascinante y el refugio está hermoso. Los comederos de colibríes son un espectáculo.'
      },
      {
        id: 'r17',
        userId: 'u17',
        userName: 'Mónica Salazar',
        userAvatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-13',
        rating: 5,
        text: 'Perfecto para ir con niños. Educativo, bonito y accesible. El tour del museo es muy interesante.'
      }
    ],
    curatedScore: 8.9,
    availability: {
      blockedDates: []
    }
  },
  {
    id: 'feria-agricultor',
    slug: 'feria-del-agricultor-san-isidro',
    title: 'Feria del Agricultor de San Isidro',
    category: 'cultura',
    tags: ['cultura', 'gastronomía', 'local', 'mercado', 'fin de semana'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'San Isidro de El General',
      lat: 9.3703769,
      lng: -83.7022269,
      meetingPointText: 'Plaza de la Feria del Agricultor, centro de San Isidro'
    },
    heroImage: 'https://i.postimg.cc/FK5g5KtB/imagen-2026-01-04-104449596.png',
    gallery: [
      'https://i.postimg.cc/FK5g5KtB/imagen-2026-01-04-104449596.png',
      'https://i.postimg.cc/x84Msf3r/imagen-2026-01-04-104543330.png'
    ],
    summary: 'Experiencia cultural auténtica en el corazón de San Isidro. Productos frescos, comida típica y vida local.',
    description: 'La Feria del Agricultor no es solo un mercado: es el pulso de Pérez Zeledón. Cada fin de semana, productores locales traen lo mejor de sus fincas: frutas que no has visto en supermercados, vegetales orgánicos, quesos artesanales, miel pura, café recién tostado. Pero lo mejor es la comida: gallos, tamales, chicharrones, jugos naturales, todo preparado al momento. Caminar entre los puestos, conversar con los agricultores, probar sabores auténticos... es sumergirse en la cultura tica de verdad. Un must para foodies y viajeros culturales.',
    durationHours: 2,
    difficulty: 'Fácil',
    capacity: 50,
    priceCRC: {
      basePerPerson: 0,
      fees: 0,
      includes: []
    },
    amenities: ['Baños públicos', 'Cajeros cerca', 'Estacionamiento público'],
    whatToBring: ['Efectivo (muchos no aceptan tarjeta)', 'Bolsas reutilizables', 'Apetito', 'Cámara'],
    rules: ['Regatear es aceptado pero con respeto', 'Probar antes de comprar es normal', 'Llegar temprano para mejor selección'],
    safety: ['Cuidar pertenencias en áreas concurridas', 'Tomar agua en día caluroso'],
    cancellationPolicy: 'Flexible',
    host: {
      id: 'host-10',
      name: 'Asociación de Ferias',
      avatar: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: true,
      responseTimeHours: 48
    },
    reviews: [
      {
        id: 'r18',
        userId: 'u18',
        userName: 'Andrea Villalobos',
        userAvatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-21',
        rating: 5,
        text: 'Auténtica experiencia tica. Los gallos de chicharrón son los mejores que he probado. Ambiente familiar y acogedor.'
      },
      {
        id: 'r19',
        userId: 'u19',
        userName: 'Jonathan Lee',
        userAvatar: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-14',
        rating: 5,
        text: 'Great cultural experience! Fresh produce, friendly people, delicious food. Go hungry and bring cash.'
      }
    ],
    curatedScore: 9.0,
    availability: {
      blockedDates: []
    }
  },
  {
    id: 'chirripo',
    slug: 'parque-nacional-chirripo',
    title: 'Parque Nacional Chirripó',
    category: 'senderismo',
    tags: ['senderismo', 'montaña', 'épico', 'premium', 'aventura'],
    location: {
      province: 'San José',
      canton: 'Pérez Zeledón',
      district: 'San Gerardo de Rivas',
      lat: 9.5134327,
      lng: -83.4946218,
      meetingPointText: 'Oficinas del Parque en San Gerardo de Rivas'
    },
    heroImage: 'https://i.postimg.cc/G2McYHbm/imagen-2026-01-04-103503928.png',
    gallery: [
      'https://i.postimg.cc/G2McYHbm/imagen-2026-01-04-103503928.png',
      'https://i.postimg.cc/MpbJVvYm/imagen-2026-01-04-103632797.png',
      'https://i.postimg.cc/mrmxpJJ5/imagen-2026-01-04-103659327.png'
    ],
    summary: 'La cima de Costa Rica. Experiencia épica de senderismo al Cerro Chirripó (3,820 msnm). Aventura de 2 días/1 noche.',
    description: 'Subir el Chirripó no es solo una caminata: es un peregrinaje. El punto más alto de Costa Rica (3,820 msnm) te desafía física y mentalmente, pero la recompensa es inmensa. Día 1: 14.5 km de subida hasta el refugio Crestones Base, atravesando cuatro ecosistemas diferentes. Noche en refugio rústico pero cómodo. Día 2: Salida a las 3 am para llegar a la cima al amanecer. Ver el sol salir desde la cumbre, con el Pacífico y el Caribe visibles en días despejados, es una experiencia que cambia tu vida. Descenso el mismo día. Requiere reserva con meses de anticipación y buena condición física. Para aventureros serios.',
    durationHours: 48,
    difficulty: 'Alta',
    capacity: 4,
    priceCRC: {
      basePerPerson: 85000,
      fees: 8000,
      includes: ['Reserva garantizada en refugio', 'Entrada al parque', 'Cama con sleeping bag', 'Guía de montaña certificado', 'Comidas (cena, desayuno, snacks)', 'Porteador para equipaje (opcional +20,000)']
    },
    amenities: ['Refugio de montaña', 'Cocina básica', 'Agua potable', 'Baños'],
    whatToBring: ['Ropa de montaña (FRÍO en la cima)', 'Botas de senderismo', 'Bastones de trekking', 'Linterna frontal', 'Capas de ropa', 'Gorro y guantes', 'Snacks extra', 'Cámara', 'Actitud positiva'],
    rules: ['Reserva obligatoria con meses de anticipación', 'Examen médico recomendado', 'Llevar toda tu basura de vuelta', 'Respetar límites del parque', 'No salirse del sendero marcado'],
    safety: ['Mal de altura puede afectar', 'Clima extremadamente cambiante', 'Temperatura puede bajar a -5°C', 'Requiere buena condición física', 'No apto para principiantes en senderismo'],
    cancellationPolicy: 'Estricta',
    host: {
      id: 'host-11',
      name: 'Chirripó Expeditions',
      avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
      verified: true,
      responseTimeHours: 12
    },
    reviews: [
      {
        id: 'r20',
        userId: 'u20',
        userName: 'Pablo Ramírez',
        userAvatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-10',
        rating: 5,
        text: 'La experiencia más intensa de mi vida. Difícil pero absolutamente vale la pena. El amanecer en la cima... no hay palabras.'
      },
      {
        id: 'r21',
        userId: 'u21',
        userName: 'Sarah Mitchell',
        userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-12-05',
        rating: 5,
        text: 'Epic! The hardest hike I\'ve done but the most rewarding. Our guide was amazing. Make sure you\'re in good shape.'
      },
      {
        id: 'r22',
        userId: 'u22',
        userName: 'Esteban Mora',
        userAvatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
        date: '2025-11-28',
        rating: 5,
        text: 'Un sueño cumplido. La subida es dura pero cada paso vale la pena. La sensación de estar en la cima de Costa Rica es indescriptible.'
      }
    ],
    curatedScore: 10.0,
    availability: {
      blockedDates: ['2026-01-08', '2026-01-09', '2026-01-12', '2026-01-13', '2026-01-18', '2026-01-19']
    }
  }
];

export const SEED_USER: User = {
  id: 'demo-user',
  email: 'demo@vivecr.cr',
  password: '123456',
  displayName: 'Usuario Demo',
  avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200',
  createdAt: new Date().toISOString(),
  preferences: ['naturaleza', 'aventura', 'fotografía']
};
