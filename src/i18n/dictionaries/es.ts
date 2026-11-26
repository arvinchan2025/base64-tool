/**
 * dictionaries/es.ts — 西班牙语字典，结构同 `Dict`。
 */
import type { Dict } from './en';

const dict: Dict = {
  site: {
    title: 'Herramienta Base64 en línea — local, sin subida, gratis',
    description:
      'Herramienta local de codificación/decodificación Base64: bidireccional (codificar y decodificar en una página), chino sin caracteres rotos (UTF-8/GBK/GB18030), por lotes línea a línea, soporte de archivos, URL-safe. Todo el cálculo ocurre localmente en tu navegador: cero subida, funciona sin conexión, sin registro y gratis.',
    ogTitle: 'Herramienta Base64 en línea — local, sin subida, gratis',
    ogDescription:
      'Herramienta Base64 en línea bidireccional, compatible con chino, por lotes, con archivos y URL-safe. Todo el cálculo ocurre localmente en tu navegador con cero subida.',
    brandName: 'Caja de herramientas Base64',
    suiteName: 'DevToolbox',
    brandTagline: 'Local · Sin subida · Chino seguro · Gratis, sin registro',
  },
  nav: {
    homeAria: 'Inicio de la caja de herramientas Base64',
    allTools: 'Todas las herramientas',
  },
  langSwitcher: {
    label: 'Cambiar idioma',
  },
  hero: {
    sectionAria: 'Herramienta de codificación/decodificación Base64 en línea',
    title: 'Herramienta Base64 de codificación/decodificación en línea',
    badge: '100% local · Cero subida · Máx. 50MB',
    purpose:
      'Codifica/decodifica texto, lotes, URL-safe y archivos de hasta 50 MB — todo local, nada se sube.',
  },
  alerts: {
    secureTitle: 'Tus datos nunca salen de este dispositivo',
    secureDesc:
      'Toda la codificación y decodificación ocurre en la memoria local del navegador: cero subida, sin red, funciona sin conexión. Procesa con confianza configuraciones, tokens e imágenes sensibles.',
    notEncryptionTitle: 'Base64 no es cifrado',
    notEncryptionDesc:
      'Base64 es solo un formato de codificación sin confidencialidad. Cualquiera puede decodificarlo. No lo uses para proteger datos realmente confidenciales.',
  },
  settings: {
    sectionTitle: 'Configuración global',
    charsetLabel: 'Codificación de caracteres',
    charsetAria: 'Codificación de caracteres',
    gbkOption: 'GBK / GB18030 (común para chino)',
    urlSafeAria: 'URL-safe',
    urlSafeLabel: 'URL-safe (Base64URL: `-`/`_`, sin `=`)',
  },
  charset: {
    utf8: 'UTF-8',
    gbk: 'GBK / GB18030 (común para chino)',
    ascii: 'ASCII',
  },
  text: {
    sectionTitle: 'Codificar/Decodificar texto',
    inputLabel: 'Original / contenido a decodificar',
    outputLabel: 'Resultado',
    inputPlaceholder:
      'Escribe texto para codificar a Base64, o pega contenido Base64 para decodificar...',
    outputPlaceholder: 'El resultado aparecerá aquí...',
    encodeBtn: 'Codificar a Base64',
    decodeBtn: 'Decodificar a texto',
    clearBtn: 'Limpiar',
    copyBtn: 'Copiar resultado',
    swapBtn: 'Intercambiar (ida y vuelta)',
    sampleBtn: 'Ejemplo',
    sampleText: '¡Hola, Base64!',
    charsAndBytes: '{chars} caracteres · {bytes} B',
  },
  textStatus: {
    encodeSuccess: 'Codificado con éxito ({charset}{extra}).',
    decodeSuccess: 'Decodificado con éxito ({charset}).',
    nothingToCopy: 'No hay nada que copiar.',
    copied: 'Copiado al portapapeles.',
    copyFailed: 'Error al copiar, selecciona y copia manualmente.',
  },
  batch: {
    sectionTitle: 'Lote línea a línea',
    inputLabel: 'Un elemento por línea',
    outputLabel: 'Un resultado por línea',
    inputPlaceholder: 'Primera línea\nSegunda línea\nTercera línea',
    outputPlaceholder: 'Los resultados aparecen uno por línea...',
    encodeBtn: 'Codificar lote',
    decodeBtn: 'Decodificar lote',
  },
  batchStatus: {
    encodeDir: 'codificación',
    decodeDir: 'decodificación',
    done: 'Lote de {dir} completado, {count} línea(s).',
    lineError: 'Línea {line}: {msg}',
    failSeparator: '; ',
    failed: '{count} línea(s) fallaron: {detail}',
  },
  file: {
    sectionTitle: 'Codificar archivo (imagen/documento) a Base64',
    sectionDesc:
      'Los archivos se convierten a Base64 localmente y nunca se suben a ningún servidor. El límite por archivo es de 50 MB; los archivos más grandes se bloquean automáticamente.',
    convertBtn: 'Convertir a Base64',
    outputLabel: 'Datos Base64 del archivo (Data URL)',
    copyBtn: 'Copiar',
    downloadBtn: 'Descargar archivo original',
    selected: 'Seleccionado: {name} ({size} KB).',
    converting: 'Leyendo archivo localmente...',
    converted:
      'Convertido en memoria local (no subido). Tamaño del archivo {size} KB.',
    copied: 'Datos Base64 del archivo copiados.',
    copyFailed: 'Error al copiar, selecciona y copia manualmente.',
    downloadTriggered: 'Descarga iniciada: {name}',
    blobNotSupported: 'Este navegador no admite descargas Blob.',
    dropzone: {
      title: 'Haz clic para elegir o arrastra un archivo',
      hint: 'Máx. 50MB · proceso local (cero subida)',
    },
    outputFormat: {
      base64: 'Base64',
      dataUri: 'Data URI',
    },
  },
  relatedTools: {
    title: 'Herramientas relacionadas',
    comingSoon: 'Próximamente',
    list: [
      {
        name: 'Codificador/Decodificador de URL',
        desc: 'Codifica o decodifica URLs de forma segura',
      },
      {
        name: 'Formateador y validador JSON',
        desc: 'Da formato, valida y comprime JSON',
      },
      {
        name: 'Decodificador JWT',
        desc: 'Inspecciona cabeceras y payloads JWT',
      },
      {
        name: 'Optimizador SVG/WebP',
        desc: 'Comprime y optimiza archivos de imagen',
      },
    ],
  },
  docs: {
    sectionTitle: 'Uso y privacidad',
    notEncryptionTitle: 'Base64 es una codificación, no cifrado',
    notEncryptionBody:
      'Base64 convierte datos binarios o texto en caracteres imprimibles para transportarlos por redes y protocolos de texto. Es completamente reversible y no ofrece confidencialidad. Usa un algoritmo de cifrado adecuado (p. ej. AES) para datos que deban permanecer secretos.',
    localFirstTitle: 'Local primero, cero subida',
    localFirstBody:
      'Todo el cálculo ocurre en la memoria local del navegador. No hay servidor backend ni se envía ninguna petición de red. Funciona sin conexión y no requiere registro, pago ni instalación.',
    charsetTitle: 'Codificación de caracteres',
    utf8Desc:
      'la codificación moderna de propósito general que admite todos los caracteres y emojis.',
    gbkDesc:
      'común en entornos chinos, cubre los caracteres Han comunes y el rango GBK habitual. Los caracteres raros fuera de la tabla incorporada dan un error en lugar de producir caracteres rotos.',
    asciiDesc:
      'solo caracteres de 7 bits; los caracteres no ASCII como el chino no se pueden representar.',
  },
  aria: {
    copyText: 'Copiar al portapapeles',
  },
  footer: {
    copyright: '© {year} DevToolbox · {brand}',
    linksTitle: 'Más',
    links: {
      faq: 'Preguntas frecuentes',
      privacy: 'Política de privacidad',
    },
  },
  privacy: {
    title: 'Política de privacidad — Caja de herramientas Base64',
    metaDescription:
      'La Caja de herramientas Base64 funciona por completo en tu navegador: procesamiento local, cero recopilación de datos, sin cookies ni rastreo, y sin scripts publicitarios de terceros.',
    heading: 'Política de privacidad',
    updated: 'Esta política describe el comportamiento real del sitio actual. (⚠ Pendiente — fecha exacta y entidad a confirmar por el solicitante.)',
    intro:
      'Esta política explica cómo el equipo de mantenimiento del sitio trata tus datos cuando usas la Caja de herramientas Base64. En resumen: procesamos todo localmente en tu dispositivo y no recopilamos nada.',
    sections: {
      localStorageTitle: 'Procesamiento local',
      localStorageBody:
        'Toda la codificación y decodificación se calcula en la memoria local de tu navegador. La herramienta no envía ninguna petición a un servidor, funciona sin conexión y ninguna copia de tus datos, resultados o archivos sale de tu dispositivo.',
      noCollectionTitle: 'Cero recopilación de datos',
      noCollectionBody:
        'No subimos, almacenamos, registramos ni recopilamos de ninguna otra forma el texto, los archivos o la configuración que procesas. Esta herramienta no tiene un servidor backend detrás, así que no hay nada que podamos recibir.',
      noCookiesTitle: 'Sin cookies de rastreo',
      noCookiesBody:
        'Esta herramienta no instala cookies de rastreo ni usa scripts de análisis o de huella digital. El único dato que tu navegador puede recordar es la preferencia de apariencia necesaria para el tema claro/oscuro.',
      adsTitle: 'Publicidad',
      adsBody:
        'El sitio no muestra actualmente publicidad de terceros ni scripts de análisis. Si en el futuro se introdujeran servicios de terceros, esta política se actualizará aquí.',
      contactTitle: 'Quién publica esta política',
      contactBody:
        'Esta política está publicada por el responsable de mantenimiento de este sitio. (⚠ Pendiente — la entidad legal o el contacto concretos a confirmar por el solicitante.)',
    },
  },
  faq: {
    title: 'Preguntas frecuentes — Caja de herramientas Base64',
    metaDescription:
      'Preguntas frecuentes sobre la Caja de herramientas Base64: si sube datos, cómo evitar que el chino se vea mal, el límite de tamaño de archivo, si Base64 es cifrado, Base64 URL-safe, el modo por lotes y si hace falta registrarse.',
    heading: 'Preguntas frecuentes',
    intro:
      'Respuestas a las dudas más comunes sobre cómo funciona esta herramienta. Todo lo que aparece aquí describe el comportamiento real y verificable de la herramienta.',
    questions: [
      {
        q: '¿La herramienta sube mis datos?',
        a: 'No. Toda la codificación y decodificación ocurre en la memoria local de tu navegador: cero subida, sin peticiones a un servidor y funciona sin conexión. Tus textos y archivos nunca salen de tu dispositivo.',
      },
      {
        q: '¿El texto en chino se verá mal?',
        a: 'No, si eliges la codificación adecuada. UTF-8 es la opción general por defecto y cubre bien el chino. En entornos chinos con GBK elige GBK / GB18030, que cubre los caracteres Han comunes. Los caracteres raros fuera de la tabla incorporada dan un error claro en lugar de caracteres rotos.',
      },
      {
        q: '¿Puedo arreglar un Base64 con chino mal codificado?',
        a: 'Sí. Si el original venía de un entorno GBK, decodifícalo con GBK / GB18030 para recuperar los caracteres; si venía de UTF-8, decodifícalo con UTF-8. Decodificar con la codificación correcta restaura el texto original.',
      },
      {
        q: '¿Cuál es el límite de tamaño de archivo?',
        a: 'Un archivo a la vez, hasta 50 MB (unos 52 428 800 bytes). Los archivos más grandes se bloquean automáticamente al seleccionarlos. Los archivos se leen por completo de forma local.',
      },
      {
        q: '¿Base64 es cifrado? ¿Puedo guardar contraseñas con él?',
        a: 'No. Base64 es un formato de codificación reversible sin confidencialidad: cualquiera puede decodificarlo. No lo uses para proteger datos secretos; usa un algoritmo de cifrado adecuado, como AES.',
      },
      {
        q: '¿Qué es Base64 URL-safe (Base64URL)?',
        a: 'Una variante que usa “-” y “_” en lugar de “+” y “/”, y omite el relleno “=”, de modo que la salida es segura en URLs y nombres de archivo. Activa la opción URL-safe en la herramienta para usarla.',
      },
      {
        q: '¿Puedo codificar o decodificar varios elementos a la vez?',
        a: 'Sí. Usa el modo por lotes línea a línea: pon un elemento por línea y la herramienta devuelve el resultado correspondiente de cada línea.',
      },
      {
        q: '¿Necesito registrarme o pagar?',
        a: 'No. La herramienta es gratis, no requiere registro ni cuenta, y no necesita instalación: solo abre la página.',
      },
    ],
    backToTool: 'Volver a la herramienta',
  },
  crossLinks: {
    faq: 'Ver también: preguntas frecuentes',
    privacy: 'Ver también: política de privacidad',
  },
  theme: {
    auto: 'Tema: sistema',
    switchLight: 'Cambiar a modo claro',
    switchDark: 'Cambiar a modo oscuro',
  },
};

export default dict;
