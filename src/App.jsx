import { useEffect, useMemo, useRef, useState } from 'react'

import logo from "./assets/logo.jpeg"

const CATEGORIAS = ['Mochilas indígenas colombianas']

/** Solo pueblos tejedoras admitidos al publicar. */
const ETIQUETAS_VENDEDOR = ['Kogui', 'Arhuaca', 'Wiwa', 'Kankuama']

/** Filtros del catálogo (pueblo · sin premium/tradicional/tejido a mano). */
const FILTROS_CATALOGO = [
  { value: 'todas', label: 'Todas' },
  { value: 'kogui', label: 'Kogui' },
  { value: 'arhuaca', label: 'Arhuaca' },
  { value: 'wiwa', label: 'Wiwa' },
  { value: 'kankuama', label: 'Kankuama' },
]

const initialForm = {
  nombre: '',
  correo: '',
  edad: '',
  contraseña: '',
  producto: '',
  caracteristicas: '',
  precioProducto: '',
  categoriaProducto: '',
  etiquetasVendedor: [],
  /** Solo ciudad / región amplia para entrega estimada simulada. */
  ciudadComprador: '',
  ciudadVendedorProducto: '',
  regionDepartamentoProducto: '',
}

/** Catálogo exclusivo: mochilas Kogui · Arhuaca · Wiwa · Kankuama (ubicación simulada por pieza). */
const MOCHILAS_COLOMBIA = [
  {
    id: 'ej-kogui-nawa',
    nombre: 'Mochila Kogui Nawá',
    descripcion:
      'Fibras naturales y motivos territoriales con silueta ergonómica: porte diario cómodo sin perder lectura cultural Kogui.',
    precio: 149_500,
    categoria: 'Mochilas indígenas colombianas',
    ciudadVendedor: 'Santa Marta',
    departamento: 'Magdalena',
    tiempoEnvioBaseDias: 2,
    stock: 6,
    origen: 'Sierra Nevada de Santa Marta',
    etiquetaCultural:
      'Kogui: el telar cuenta la montaña sagrada como memoria viva — cada geometría alude al vínculo con el mundo y el orden natural.',
    infoCultural:
      'Los Kogui conciben las mochilas como una extensión del cuidado del territorio sagrado; los colores tierra dialoguean con el paisaje de la Sierra.',
    etiquetaArtesanal: 'Mochila Kogui · Nawá',
    etiquetas: ['Kogui'],
    esArtesanalIndigena: true,
    imagen: 'https://wovenwildly.com/wp-content/uploads/2023/07/tradicional.jpg',
  },
  {
    id: 'ej-kogui-serankua',
    nombre: 'Mochila Kogui Serankua',
    descripcion:
      'Versión alta de la forma clásica, asas firmes y cuerpo profundo pensado para día largo — equilibrio utilitario + identidad territorial.',
    precio: 162_900,
    categoria: 'Mochilas indígenas colombianas',
    ciudadVendedor: 'Riohacha',
    departamento: 'La Guajira',
    tiempoEnvioBaseDias: 3,
    stock: 4,
    origen: 'Sierra Nevada de Santa Marta',
    etiquetaCultural:
      'Pueblo Kogui: símbolo de continuidad con la madre montaña — la pieza lleva firmeza textual y mensaje territorial.',
    infoCultural:
      'Este diseño parte de comunidades relacionadas comercialmente con la cara guajira; el relato conserva vínculos con prácticas de la Sierra Nevada.',
    etiquetaArtesanal: 'Mochila Kogui · Serankua',
    etiquetas: ['Kogui'],
    esArtesanalIndigena: true,
    imagen: 'https://wovenwildly.com/wp-content/uploads/2023/07/tradicional.jpg',
  },
  {
    id: 'ej-arhuaca-aluna',
    nombre: 'Mochila Arhuaca Aluna',
    descripcion:
      'Geometría Iku bien definida sobre lana, cuerpo contundente y proporción muy reconocible en colecciones de arte textil colombiano.',
    precio: 168_000,
    categoria: 'Mochilas indígenas colombianas',
    ciudadVendedor: 'Valledupar',
    departamento: 'Cesar',
    tiempoEnvioBaseDias: 2,
    stock: 10,
    origen: 'Sierra Nevada de Santa Marta · pueblo Iku (Arhuaco)',
    etiquetaCultural:
      'Arhuaca / Iku: la «maku» es objeto cultural y ceremonial — tejido pensado como portador de historia y reciprocidad.',
    infoCultural:
      'Las mochila Iku aparecen en rituales y el uso cotidiano; la lectura geométrica refleja orden social y cosmos según conocimiento ancestral.',
    etiquetaArtesanal: 'Mochila Arhuaca · Aluna',
    etiquetas: ['Arhuaca'],
    esArtesanalIndigena: true,
    imagen:
      'https://artesaniascolombianas.co/wordpress/wp-content/uploads/2017/11/mochila_arhuaca_350_1.jpg',
  },
  {
    id: 'ej-arhuaca-iku',
    nombre: 'Mochila Arhuaca Íku',
    descripcion:
      'Construcción densa para viaje corto — ribetes firmes y gama sobria muy buscada en vitrinas de diseño nacional.',
    precio: 185_750,
    categoria: 'Mochilas indígenas colombianas',
    ciudadVendedor: 'Santa Marta',
    departamento: 'Magdalena',
    tiempoEnvioBaseDias: 2,
    stock: 3,
    origen: 'Sierra Nevada de Santa Marta · pueblo Iku (Arhuaco)',
    etiquetaCultural:
      'Iku-Arhuaca: alta legibilidad simbólica — pieza muy identificada con el norte colombiano y el hábitat montañoso.',
    infoCultural:
      'Este modelo enfatiza el contraste tonal que distingue a muchas Ikú en mercados artesanos; sirve también como pieza cotidiana de viaje liviano.',
    etiquetaArtesanal: 'Mochila Arhuaca · Íku',
    etiquetas: ['Arhuaca'],
    esArtesanalIndigena: true,
    imagen:
      'https://artesaniascolombianas.co/wordpress/wp-content/uploads/2017/11/mochila_arhuaca_350_1.jpg',
  },
  {
    id: 'ej-wiwa-malayo',
    nombre: 'Mochila Wiwa Malayo',
    descripcion:
      'Contrastes claros, textura táctil marcada — diseño práctico con estética limpia y autenticidad Wiwa muy visible.',
    precio: 134_200,
    categoria: 'Mochilas indígenas colombianas',
    ciudadVendedor: 'Bogotá',
    departamento: 'Cundinamarca',
    tiempoEnvioBaseDias: 3,
    stock: 8,
    origen: 'Sierra Nevada de Santa Marta · pueblo Wiwa',
    etiquetaCultural:
      'Wiwa (Malayo): el tejido transmite historia familiar y vínculos con el territorio; los ribetes destacan líneas propias del pueblo.',
    infoCultural:
      'Los Wiwa comparten ciclo textil en la Sierra; este ejemplar simula punto de distribución urbana desde la capital manteniendo relato territorial.',
    etiquetaArtesanal: 'Mochila Wiwa · Malayo',
    etiquetas: ['Wiwa'],
    esArtesanalIndigena: true,
    imagen:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7qOlX2OLtDpLRYm-cYJtKm2Oq6bnRzaQBTQ&s',
  },
  {
    id: 'ej-wiwa-chip',
    nombre: 'Mochila Wiwa Ribete Claro',
    descripcion:
      'Versión urbana ultraportable — carácter territorial Wiwa pero medida contenida para el día a día.',
    precio: 139_990,
    categoria: 'Mochilas indígenas colombianas',
    ciudadVendedor: 'Valledupar',
    departamento: 'Cesar',
    tiempoEnvioBaseDias: 2,
    stock: 5,
    origen: 'Sierra Nevada de Santa Marta · pueblo Wiwa',
    etiquetaCultural:
      'Wiwa: el color y el ribete comunican territorialidad cotidiana; es pieza cercana para quien valoriza historia en formato compacto.',
    infoCultural:
      'Este modelo enlaza prácticamente con ferias locales del Valle del río Cesar y circuitos cercanos de comercialización rural.',
    etiquetaArtesanal: 'Mochila Wiwa · Ribete claro',
    etiquetas: ['Wiwa'],
    esArtesanalIndigena: true,
    imagen:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7qOlX2OLtDpLRYm-cYJtKm2Oq6bnRzaQBTQ&s',
  },
  {
    id: 'ej-kankuamo-terr',
    nombre: 'Mochila Kankuama Terracota',
    descripcion:
      'Paleta mineral, tejido denso y base resistente — versión muy sólida de la línea Kankuama para trabajo o viaje medio.',
    precio: 181_900,
    categoria: 'Mochilas indígenas colombianas',
    ciudadVendedor: 'Santa Marta',
    departamento: 'Magdalena',
    tiempoEnvioBaseDias: 2,
    stock: 5,
    origen: 'Sierra Nevada de Santa Marta · pueblo Kankuamo',
    etiquetaCultural:
      'Kankuamo: tradición fuertemente territorial en la cara atlántica de la Sierra — tejidos con alta durabilidad y narrativa montañesa.',
    infoCultural:
      'Sus piezas mezclan utilidad ceremonial y económica; la variante terracota juega con arcilla y piedra vistas en el paisaje costero alto.',
    etiquetaArtesanal: 'Mochila Kankuama · Terracota',
    etiquetas: ['Kankuama'],
    esArtesanalIndigena: true,
    imagen:
      'https://artesaniasdecolombia.com.co/document/noticias/Colombia-artesnal-Kankuamo-3-artesanias-colombia-2020-2.jpg',
  },
  {
    id: 'ej-kankuamo-alta',
    nombre: 'Mochila Kankuama Alta Densidad',
    descripcion:
      'Construcción reforzada con presencia marcada para vitrina o uso intenso — pieza destacada dentro del catálogo Kankuama.',
    precio: 196_450,
    categoria: 'Mochilas indígenas colombianas',
    ciudadVendedor: 'Riohacha',
    departamento: 'La Guajira',
    tiempoEnvioBaseDias: 3,
    stock: 2,
    origen: 'Sierra Nevada de Santa Marta · pueblo Kankuamo',
    etiquetaCultural:
      'Kankuama: alta densidad simboliza trabajo prolongado sobre el telar — reconocimiento al tiempo vivo del telar ancestral.',
    infoCultural:
      'Este estilo circula especialmente desde ferias alto guajiras; remite siempre al origen territorial en montaña y cara atlántica compartida.',
    etiquetaArtesanal: 'Mochila Kankuama · Alta densidad',
    etiquetas: ['Kankuama'],
    esArtesanalIndigena: true,
    imagen:
      'https://artesaniasdecolombia.com.co/document/noticias/Colombia-artesnal-Kankuamo-3-artesanias-colombia-2020-2.jpg',
  },
]

function crearProductosEjemplo() {
  return MOCHILAS_COLOMBIA.map((m) => ({
    ...m,
    esPublicacionPropia: false,
  }))
}

function formatPrecio(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)
}

function normalizarTexto(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
}

function productoCumpleFiltroNicho(p, filtro) {
  if (filtro === 'todas') return true
  const tags = (p.etiquetas || []).map((t) => normalizarTexto(String(t)))
  const nombreN = normalizarTexto(p.nombre || '')
  const cult = normalizarTexto(p.etiquetaCultural || '')
  if (filtro === 'kogui')
    return tags.some((t) => t.includes('kogui')) || nombreN.includes('kogui') || cult.includes('kogui')
  if (filtro === 'arhuaca')
    return (
      tags.some((t) => t.includes('arhuaca')) ||
      nombreN.includes('arhuaca') ||
      nombreN.includes('arhuacas') ||
      cult.includes('arhuaca') ||
      cult.includes('iku')
    )
  if (filtro === 'wiwa')
    return tags.some((t) => t.includes('wiwa')) || nombreN.includes('wiwa') || cult.includes('wiwa')
  if (filtro === 'kankuama')
    return (
      tags.some((t) => t.includes('kankuama')) ||
      nombreN.includes('kankuama') ||
      nombreN.includes('kankuamo') ||
      cult.includes('kankuam')
    )
  return true
}

/** Coordenadas aproximadas solo para demo (distancia Haversine simplificada con radio fijo). */
const COORD_CIUDAD = {
  'santa marta': { lon: -74.2, lat: 11.24 },
  valledupar: { lon: -73.25, lat: 10.46 },
  riohacha: { lon: -72.91, lat: 11.54 },
  bogota: { lon: -74.07, lat: 4.71 },
  barranquilla: { lon: -74.8, lat: 10.96 },
  medellin: { lon: -75.56, lat: 6.25 },
  cartagena: { lon: -75.54, lat: 10.39 },
  cali: { lon: -76.53, lat: 3.45 },
  bucaramanga: { lon: -73.12, lat: 7.12 },
  monteria: { lon: -75.88, lat: 8.75 },
  pasto: { lon: -77.28, lat: 1.21 },
  ibague: { lon: -75.23, lat: 4.44 },
  neiva: { lon: -75.29, lat: 2.93 },
  popayan: { lon: -76.61, lat: 2.44 },
  tunja: { lon: -73.36, lat: 5.54 },
  pereira: { lon: -75.69, lat: 4.81 },
  manizales: { lon: -75.52, lat: 5.07 },
}

/** Clave interna estable (minúsculas, sin acentos, espacio simple). */
function claveNormalizadaUbicacion(s) {
  return normalizarTexto(String(s || ''))
    .replace(/\s+/g, ' ')
    .trim()
}

const ALIAS_CLAVE_ETIQUETA = {
  bogota: 'Bogotá',
  medellin: 'Medellín',
  monteria: 'Montería',
  ibague: 'Ibagué',
  popayan: 'Popayán',
  riohacha: 'Riohacha',
  valledupar: 'Valledupar',
  bucaramanga: 'Bucaramanga',
  barranquilla: 'Barranquilla',
  cartagena: 'Cartagena',
  'santa marta': 'Santa Marta',
  cali: 'Cali',
  pasto: 'Pasto',
  neiva: 'Neiva',
  tunja: 'Tunja',
  pereira: 'Pereira',
  manizales: 'Manizales',
}

function etiquetaBonitaCiudadDesdeEntrada(raw) {
  const cl = claveNormalizadaUbicacion(raw)
  if (!cl) return ''
  if (ALIAS_CLAVE_ETIQUETA[cl]) return ALIAS_CLAVE_ETIQUETA[cl]
  const t = String(raw).trim().replace(/\s+/g, ' ')
  return t.replace(/\b\w/g, (c) => c.toUpperCase())
}

function construirRegistroUbicacionesSemilla() {
  const nombres = [
    'Medellín',
    'Barranquilla',
    'Bucaramanga',
    'Pereira',
    'Bogotá',
    'Santa Marta',
    'Valledupar',
    'Riohacha',
    'Cartagena',
    'Cali',
    'Pasto',
    'Ibagué',
    'Neiva',
    'Manizales',
    'Popayán',
    'Montería',
    'Tunja',
  ]
  const out = {}
  for (const n of nombres) {
    const k = claveNormalizadaUbicacion(n)
    if (k) out[k] = { etiqueta: etiquetaBonitaCiudadDesdeEntrada(n) }
  }
  return out
}

function mergeMapaCoordsDesdeRegistro(registro) {
  const m = { ...COORD_CIUDAD }
  for (const k of Object.keys(registro)) {
    if (!m[k]) {
      const h = hashString(k)
      m[k] = { lat: 4.2 + (h % 180) / 450, lon: -74.2 - (h % 220) / 450 }
    }
  }
  return m
}

function resolverClaveCoordenada(textoCiudad, mapaCoords) {
  const cl = claveNormalizadaUbicacion(textoCiudad)
  if (!cl) return null
  if (mapaCoords[cl]) return cl
  for (const key of Object.keys(mapaCoords)) {
    if (cl.includes(key) || key.includes(cl)) return key
  }
  return null
}

function extraerCiudadDesdeTexto(texto, registroUbicaciones) {
  const low = normalizarTexto(texto)
  let best = ''
  for (const { etiqueta } of Object.values(registroUbicaciones)) {
    const ne = normalizarTexto(etiqueta)
    if (ne && low.includes(ne) && String(etiqueta).length > best.length) best = etiqueta
  }
  return best || null
}

/** Si el usuario escribe “medellín” sin estar aún en el registro pero es un intento explícito de ciudad. */
function candidatoCiudadLiteral(texto) {
  const t = String(texto || '').trim()
  if (!t || t.length > 72) return null
  if (/[#@/&]|[\d]{3}/.test(t)) return null
  const stripped = t.replace(/^["'«»]+|["'«»]+$/g, '').trim()
  if (!stripped) return null
  const corta = stripped.split(/[,;]|(\s+-\s+)/)[0]?.trim()
  return corta && corta.length >= 3 ? corta : null
}

function fusionarUbicacionEnRegistro(registroUbicaciones, entradaCruda) {
  if (!String(entradaCruda ?? '').trim()) return { registro: registroUbicaciones, etiqueta: '' }
  const etiqueta = etiquetaBonitaCiudadDesdeEntrada(entradaCruda)
  const cl = claveNormalizadaUbicacion(etiqueta)
  if (!cl) return { registro: registroUbicaciones, etiqueta: '' }
  if (registroUbicaciones[cl]) {
    return { registro: registroUbicaciones, etiqueta: registroUbicaciones[cl].etiqueta }
  }
  return { registro: { ...registroUbicaciones, [cl]: { etiqueta } }, etiqueta }
}

function resolverCiudadChat(textoUsuario, registroUbicaciones, esperandoUbicacion) {
  const known = extraerCiudadDesdeTexto(textoUsuario, registroUbicaciones)
  if (known) return known
  if (esperandoUbicacion) {
    const lit = candidatoCiudadLiteral(textoUsuario)
    if (lit) return etiquetaBonitaCiudadDesdeEntrada(lit)
  }
  return null
}

function distanciaKmSimulada(a, b, mapaCoords) {
  const ka = resolverClaveCoordenada(a, mapaCoords)
  const kb = resolverClaveCoordenada(b, mapaCoords)
  if (!ka || !kb) return null
  const A = mapaCoords[ka]
  const B = mapaCoords[kb]
  if (!A || !B) return null
  const R = 6371
  const dLat = ((B.lat - A.lat) * Math.PI) / 180
  const dLon = ((B.lon - A.lon) * Math.PI) / 180
  const la =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((A.lat * Math.PI) / 180) * Math.cos((B.lat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2
  return Math.round(R * (2 * Math.atan2(Math.sqrt(la), Math.sqrt(Math.max(0, 1 - la)))))
}

/** Días hábiles simulados; `mapaCoords` incluye ciudades dinámicas registradas en la demo. */
function estimarEntregaHumana(producto, ciudadClienteNombre, mapaCoords) {
  const base = Math.max(1, Number(producto.tiempoEnvioBaseDias) || 2)
  const origen = `${producto.ciudadVendedor || ''}`
  const destino = ciudadClienteNombre
  const km = distanciaKmSimulada(origen, destino, mapaCoords)
  const extraKm = km == null ? 2 : Math.min(5, Math.max(0, Math.round(km / 280)))
  const diasMin = Math.min(14, base + extraKm)
  const diasMax = Math.min(14, diasMin + 1 + (hashString(`${producto.id}|${destino}`) % 2))
  const kmTxt = km == null ? 'una cobertura nacional aproximada' : `unos **${km} km** simulados`
  return { diasMin, diasMax, km, kmTxt }
}

function obtenerPueblo(producto) {
  const tags = producto.etiquetas || []
  const t = tags.find((x) => /kogui|arhuaca|wiwa|kankuama/i.test(String(x)))
  if (t) return t
  const n = normalizarTexto(producto.nombre)
  if (n.includes('kogui')) return 'Kogui'
  if (n.includes('arhuaca')) return 'Arhuaca'
  if (n.includes('wiwa')) return 'Wiwa'
  if (n.includes('kankuama')) return 'Kankuama'
  return 'Indígena'
}

function filtrarProductosPorNombreParcial(productos, q) {
  const nq = normalizarTexto(q).trim()
  if (!nq) return []
  return productos.filter((p) => {
    const nn = normalizarTexto(p.nombre)
    if (nn.includes(nq)) return true
    const toks = nq.split(/\s+/).filter((w) => w.length >= 3)
    if (toks.some((w) => nn.includes(w))) return true
    const tokensNombre = nn.split(/\s+/).filter((x) => x.length > 0)
    for (const tn of tokensNombre) {
      if (tn.includes(nq) || (nq.length >= 3 && tn.startsWith(nq.slice(0, Math.min(tn.length, nq.length))))) return true
    }
    return false
  })
}

function productosMasBaratosTop(productos, n = 4) {
  return [...productos].sort((a, b) => a.precio - b.precio).slice(0, n)
}

function textoStock(producto) {
  const s = Number(producto.stock)
  if (Number.isNaN(s) || s <= 0) return 'Sin unidades disponibles en esta demo (stock 0).'
  if (s <= 3) return `Quedan **${s}** unidades; conviene definir rápido.`
  return `Hay **${s}** unidades disponibles en esta demo.`
}

function tokenizar(s) {
  return normalizarTexto(s)
    .replace(/[^a-z0-9áéíóúñü\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2)
}

function hashString(str) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) h = Math.imul(31, h) + str.charCodeAt(i)
  return Math.abs(h)
}

function shuffleMezcla(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function scoreCoincidenciaProducto(p, textoUsuario) {
  const words = new Set(tokenizar(textoUsuario))
  const nu = normalizarTexto(textoUsuario).trim()
  const nn = normalizarTexto(p.nombre)
  const partesNombre = nn.split(/\s+/).filter((x) => x.length > 2)
  let score = 0
  const blobCampos = `${p.descripcion || ''} ${p.origen || ''} ${p.categoria || ''} ${p.infoCultural || ''} ${p.etiquetaCultural || ''} ${(p.etiquetas || []).join(
    ' ',
  )} ${p.ciudadVendedor || ''} ${p.departamento || ''}`
  const partes = [...tokenizar(blobCampos)]
  for (const w of partes) if (words.has(w)) score += 2
  /** Subcadena exacta sobre nombre fuerte */
  if (nu.length >= 3 && nn.includes(nu)) score += 18
  for (const w of partesNombre) {
    if (w.length >= 4 && nu.includes(w)) score += 7
    if (w.length >= 4 && words.has(w)) score += 5
    /** coincide inicio tipo “arq…” -> “arhuaca” cortado */
    if (w.length >= 4 && nu.length >= 3) {
      const pref = Math.min(w.length, nu.length >= 8 ? 8 : 5)
      if (w.startsWith(nu.slice(0, pref)) || nu.startsWith(w.slice(0, pref))) score += 4
    }
  }
  /** “kog”, “arh”, etc. fuzz >=4 chars substring */
  for (let i = 0; i < nu.length - 3; i += 1) {
    const substr = nu.slice(i, Math.min(i + 8, nu.length))
    if (substr.length >= 4 && nn.includes(substr)) score += 3
  }
  /** Referencia corta conocida sin “mochila” */
  const puebloNombre = obtenerPueblo(p)
  if (/kogui/i.test(textoUsuario) && puebloNombre === 'Kogui') score += 10
  if (/(arhuaca|iku|arhuaco)/i.test(textoUsuario) && puebloNombre === 'Arhuaca') score += 10
  if (/wiwa/i.test(textoUsuario) && puebloNombre === 'Wiwa') score += 10
  if (/kankuam/i.test(textoUsuario) && puebloNombre === 'Kankuama') score += 10
  return score
}

function encontrarMejorProducto(productos, textoUsuario) {
  let best = null
  let bestScore = 0
  for (const p of productos) {
    const s = scoreCoincidenciaProducto(p, textoUsuario)
    if (s > bestScore) {
      bestScore = s
      best = p
    }
  }
  return { best, score: bestScore }
}

function obtenerProductoPreferido(catalogo, textoActual, historiaUsuario, ultimoId) {
  const blob = [...historiaUsuario, textoActual].join(' ')
  const hinted = catalogo.find((p) => p.id === ultimoId)
  if (hinted) {
    /** Si hay conflicto grande con nueva consulta por pueblo diferente */
    const { best } = encontrarMejorProducto(catalogo, textoActual)
    const puebloUlt = obtenerPueblo(hinted)
    const puebloBest = best ? obtenerPueblo(best) : null
    if (
      best &&
      puebloUlt !== puebloBest &&
      /kogui|arhuaca|wiwa|kankuam/i.test(normalizarTexto(textoActual)) &&
      scoreCoincidenciaProducto(best, textoActual) >= 10
    ) {
      return best
    }
    return hinted
  }
  const { best, score } = encontrarMejorProducto(catalogo, blob)
  if (best && score >= 5) return best
  const { best: b2 } = encontrarMejorProducto(catalogo, textoActual)
  return b2
}

function filtrosPorPuebloDesde(textoUsuario) {
  const n = normalizarTexto(textoUsuario)
  if (n.includes('kogui')) return (p) => obtenerPueblo(p) === 'Kogui'
  if (n.includes('arhuaca') || n.includes('arhuaco') || /\biku\b/.test(n))
    return (p) => obtenerPueblo(p) === 'Arhuaca'
  if (n.includes('wiwa')) return (p) => obtenerPueblo(p) === 'Wiwa'
  if (n.includes('kankuama') || n.includes('kankuamo')) return (p) => obtenerPueblo(p) === 'Kankuama'
  return null
}

function obtenerSimilares(producto, catalogo, max = 3) {
  const resto = catalogo.filter((p) => p.id !== producto.id)
  const mismoPueblo = obtenerPueblo(producto)
  const palabras = new Set(tokenizar(`${producto.nombre} ${producto.descripcion}`))
  const scored = resto.map((p) => {
    const t = tokenizar(`${p.nombre} ${p.descripcion}`)
    let c = 0
    for (const w of t) if (palabras.has(w)) c += 1
    if (obtenerPueblo(p) === mismoPueblo) c += 4
    return { p, c }
  })
  scored.sort((a, b) => b.c - a.c)
  const top = scored.filter((x) => x.c > 0).slice(0, max).map((x) => x.p)
  if (top.length >= max) return top
  const extra = shuffleMezcla(resto.filter((p) => !top.includes(p)))
  return [...top, ...extra].slice(0, max)
}

function fichaBreveMarkdown(prod, ciudadClienteNombre, mapaCoords) {
  const entrega = ciudadClienteNombre
    ? estimarEntregaHumana(prod, ciudadClienteNombre, mapaCoords)
    : null
  const tramo = entrega ? `${entrega.diasMin}–${entrega.diasMax} días hábiles` : `${prod.tiempoEnvioBaseDias ?? 2}–${(prod.tiempoEnvioBaseDias ?? 2) + 2} días hábiles (según ciudad)`
  return [
    `• **Nombre:** ${prod.nombre}`,
    `• **Precio:** ${formatPrecio(prod.precio)}`,
    `• **Etiqueta cultural:** ${prod.etiquetaCultural ?? prod.etiquetaArtesanal ?? obtenerPueblo(prod)}`,
    `• **Vendedor aprox:** ${prod.ciudadVendedor ?? '—'}, ${prod.departamento ?? 'Colombia'}`,
    `• **Stock demo:** ${textoStock(prod)}`,
    `• **Entrega simulada${ciudadClienteNombre ? ` para **${ciudadClienteNombre}**` : ''}:** ${tramo}.`,
    entrega?.km != null ? `• **Distancia simulada** frente al despacho: ${entrega.kmTxt}.` : null,
    `• **Historia breve:** ${prod.infoCultural ?? prod.origen}`,
  ]
    .filter(Boolean)
    .join('\n')
}

function mensajeProductoDetalladoBot(prod, catalogoProductos, intro, ciudadClienteNombre, mapaCoords) {
  return {
    role: 'bot',
    tipo: 'producto',
    texto:
      `${intro}\n\n` +
      `${fichaBreveMarkdown(prod, ciudadClienteNombre, mapaCoords)}\n\n` +
      `Si quieres, te dejo también **ideas parecidas** para comparar.`,
    productoDestacado: prod,
    similares: obtenerSimilares(prod, catalogoProductos, 3),
  }
}

/** Intérprete del chat IA (sin APIs): memoria corta + intents + catálogo real. */
function procesarMensajeChatbot(
  textoUsuario,
  catalogoProductos,
  {
    esperandoUbicacion,
    ciudadCliente,
    ultimoProductoId,
    historialUsuario,
    mapaCoords,
    registroUbicaciones,
    productosResultadoBusqueda,
    pedidos,
  },
) {
  const raw = textoUsuario.trim()
  const lower = normalizarTexto(raw)
  /** Detección de ciudad (registro conocido + literales cuando el usuario indica ubicación). */
  let ciudadDetectada = resolverCiudadChat(raw, registroUbicaciones, esperandoUbicacion)
  if (!ciudadDetectada && /\b(soy de|vivo en|estoy en|me encuentro en|desde)\b/i.test(raw)) {
    const sinPref = raw.replace(/^(?:soy de|vivo en|estoy en|me encuentro en|desde)\s+/i, '')
    ciudadDetectada = resolverCiudadChat(sinPref, registroUbicaciones, true)
  }

  /** Extracción flexible: “quiero enviar a manizales” */
  if (!ciudadDetectada && /\b(a|hacia|para)\s+[a-záéíóúñ\s]{3,}\b/i.test(raw)) {
    const m = raw.match(/\b(?:a|hacia|para)\s+([A-Za-zÁÉÍÓÚáéíóúÑñ\s]+)$/i)
    if (m?.[1]) ciudadDetectada = resolverCiudadChat(m[1], registroUbicaciones, esperandoUbicacion) || m[1].trim()
  }

  let convCiudad = ciudadCliente ?? null
  let convUlt = ultimoProductoId ?? null
  if (ciudadDetectada) convCiudad = ciudadDetectada

  /** Snapshot para envíos combinando lo escrito recién + lo recordado esta sesión. */
  const ciudadActivaParaEntrega = convCiudad

  if (
    /\b(mis\s+pedidos|estado\s+(de\s+)?mi\s+pedido|donde\s+esta\s+mi\s+compra|seguimiento)/i.test(lower)
  ) {
    if (!pedidos?.length) {
      return {
        mensajeBot: {
          role: 'bot',
          tipo: 'texto',
          texto:
            'Aún **no hay pedidos** registrados en esta sesión. Cuando **finalices una compra** desde el checkout, aparecerán en **Mis pedidos** con estado y entrega simulada.',
        },
        nextEsperando: false,
        ciudadCliente: convCiudad,
        ultimoProductoId: convUlt,
      }
    }
    const ult = pedidos[0]
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'texto',
        texto:
          `Llevas **${pedidos.length} pedido(s)** en la demo. El más reciente (**${ult.id}**) está **${ult.estado}** hacia **${ult.ciudadEntrega}** — entrega aprox. **${ult.entregaVentana}**. Abre **Mis pedidos** en la barra superior para ver el historial completo.`,
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  if (
    productosResultadoBusqueda?.length &&
    /\b(busqueda|buscador|resultados|lo que sale al buscar|filtro actual)\b/i.test(lower)
  ) {
    const top = productosResultadoBusqueda.slice(0, 4)
    convUlt = top[0]?.id ?? convUlt
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'recomendaciones',
        texto:
          'Con el **texto actual del buscador** estas piezas encajan bien en el catálogo local. Pulsa **Ver detalle** en la tarjeta o dime **“abre [nombre parcial]”**:',
        recomendaciones: top,
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  if (/\babre\b/i.test(lower) || /\bver\s+ficha\b/i.test(lower)) {
    const { best } = encontrarMejorProducto(catalogoProductos, raw)
    if (best && scoreCoincidenciaProducto(best, raw) >= 3) {
      convUlt = best.id
      return {
        mensajeBot: {
          role: 'bot',
          tipo: 'texto',
          texto:
            `Listo — abre la ficha de **${best.nombre}** desde el catálogo (también puedes pulsar **Ver detalle** en la tarjeta).`,
        },
        nextEsperando: false,
        ciudadCliente: convCiudad,
        ultimoProductoId: best.id,
        abrirModalProductoId: best.id,
      }
    }
  }

  const emit = (mensajeBot, esperandoUbicacionNext = false) => ({
    mensajeBot,
    nextEsperando: esperandoUbicacionNext,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
  })

  if (!raw) {
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'texto',
        texto:
          'Puedes escribir algo como **“quiero una mochila Wiwa”** o **“envíos a Bogotá”**. Estoy usando solo la demo local, así que voy al grano sin inventarme datos fuera del catálogo.',
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  /** Materiales/patrones: sin mencionar etiquetas fuera de foco (sin premium/tradicional/tejido a mano en copy). */
  if (/\b(telar|fibra natural|fibra colombiana|patr[oó]n)\b/.test(lower)) {
    const picks = shuffleMezcla([...catalogoProductos]).slice(0, 3)
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'recomendaciones',
        texto:
          'En esta vitrina trabajo solo con **mochilas Kogui, Arhuaca, Wiwa y Kankuama** con narrativa territorial de **Sierra Nevada** y alrededores. Estas referencias muestran textura y proporciones distintas:',
        recomendaciones: picks,
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  /** Catálogo / inventario textual */
  if (
    /\b(qu[eé]\s+productos\s+tienes|lista\s+completa|cat[aá]logo\s+completo)\b/i.test(lower) ||
    (/\bqu[eé]\s+hay disponible\b/i.test(lower) && /\bal marketplace\b|\bai\b|\bcat[aá]logo\b/i.test(lower))
  ) {
    const lineas = catalogoProductos.map(
      (p) =>
        `• **${p.nombre}** — ${formatPrecio(p.precio)} — **${obtenerPueblo(p)}** — ${textoStock(p)} — ${p.ciudadVendedor ?? '—'}, ${p.departamento ?? '—'}.`,
    )
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'texto',
        texto: `Aquí tienes el **detalle rápido** de lo disponible en la demo (${catalogoProductos.length} referencias):\n\n${lineas.join('\n')}`,
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  const fnPuebloLista = filtrosPorPuebloDesde(raw)

  /** “Muéstrame mochilas arhuacas” */
  const quiereVerFamilia =
    /\b(mu[eé]strame|muestra|quiero\s+ver|ens[eé]\s+me|filtro\s+para)\b/i.test(raw) &&
    /\b(mochila|mochilas)\b/.test(lower)

  /** “quiero una mochila kogui” */
  const quierePedirFamilia =
    /\bquiero\b/.test(lower) && /\bmochila\b/.test(lower) && /kogui|arhuaca|wiwa|kankuama|iku|arhuaco|kankuamo/.test(lower)

  if (
    quiereVerFamilia ||
    quierePedirFamilia ||
    /\b(mochila|mochilas)\b/.test(lower) ||
    /kogui|arhuaca|wiwa|kankuama|iku|arhuaco|kankuamo/i.test(lower)
  ) {
    let pool = catalogoProductos
    if (fnPuebloLista) pool = catalogoProductos.filter(fnPuebloLista)
    if (pool.length === 0 && fnPuebloLista) pool = catalogoProductos
    /** Si muy genérico, priorizar muestra variada por pueblo */
    const picks =
      pool.length <= 6
        ? pool
        : shuffleMezcla([...pool]).slice(
            0,
            Math.min(6, hashString(lower + 'show') % 2 === 0 ? 6 : 4),
          )

    /** Si mención suficientemente precisa intentar un producto */
    const { best, score } = encontrarMejorProducto(catalogoProductos, raw)
    if (
      best &&
      score >= 10 &&
      /mochila|kogui|arhuaca|wiwa|kankuam|sku| modelo/i.test(lower)
    ) {
      convUlt = best.id
      return emit(
        mensajeProductoDetalladoBot(
          best,
          catalogoProductos,
          `¡Buen ojo! Con lo que describes encaja muy bien **${best.nombre}**. Aquí tienes la ficha y similares concretos.`,
          convCiudad ?? undefined,
          mapaCoords,
        ),
        false,
      )
    }

    /** Caso especial: frase muy corta sólo tipo “kogui”, “Wiwa…” */
    if (fnPuebloLista && pool.every((x) => fnPuebloLista(x))) {
      const top = [...pool].sort((a, b) => scoreCoincidenciaProducto(b, raw) - scoreCoincidenciaProducto(a, raw)).slice(0, 4)
      convUlt = top[0]?.id ?? convUlt
      return {
        mensajeBot: {
          role: 'bot',
          tipo: 'recomendaciones',
          texto:
            `Estas opciones están asociadas a la **línea ${obtenerPueblo(pool[0] ?? catalogoProductos[0])}** en nuestra selección demo. Todas muestran **origen**, **precio en COP**, **ubicación del vendedor** y **stock simulado** en la tienda:`,
          recomendaciones: top,
        },
        nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
      }
    }

    const reco = shuffleMezcla([...(picks.length ? picks : pool)]).slice(
      0,
      Math.min(pool.length || picks.length || 6, 4),
    )
    convUlt = reco[0]?.id ?? convUlt
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'recomendaciones',
        texto:
          'Estas son **referencias vivas del catálogo** (nombre, COP, ubicación del vendedor y stock aparecen también en cada tarjeta). Compara y dime si necesitas algo **más urbano**, **más amplio**, o de **otra comunidad**. ',
        recomendaciones: reco,
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  if (/\b(cultura|cultural|origen|sierra nevada|ind[ií]gena|comunidad|pueblo\s+tejedor)\b/.test(lower)) {
    const prod = obtenerProductoPreferido(catalogoProductos, raw, historialUsuario, ultimoProductoId ?? null)
    if (prod) {
      const similares = obtenerSimilares(prod, catalogoProductos, 2)
      convUlt = prod.id
      return {
        mensajeBot: {
          role: 'bot',
          tipo: 'producto',
          texto: `Este es un buen ejemplo de **mensaje territorial** dentro del catálogo:\n\n**${prod.etiquetaCultural ?? obtenerPueblo(prod)}**\n\n_Resumen folklórico (demo):_\n${prod.infoCultural ?? prod.origen}\n\nAquí llevas fichas relacionadas.`,
          productoDestacado: prod,
          similares,
        },
        nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
      }
    }
  }

  if (/\b(ma[sá]s barata|m[aá]s baratos|economica|económica|la m[aá]s cara|ordenar por precio)\b/i.test(lower)) {
    const baratas = productosMasBaratosTop(catalogoProductos, Math.min(catalogoProductos.length, 4))
    convUlt = baratas[0]?.id ?? convUlt
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'texto',
        texto: `Aquí están las **opciones mejor posicionadas en precio dentro de esta demo**, de menor a mayor referencia rápida:\n\n${baratas
          .map(
            (p, idx) =>
              `${idx + 1}. **${p.nombre}** — ${formatPrecio(p.precio)} — **${obtenerPueblo(p)}** (${p.ciudadVendedor}).`,
          )
          .join('\n')}`,
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  /** Ubicación / envíos combinados CiudadCliente + productRef */
  if (esperandoUbicacion && raw.length > 0) {
    const ciudadGuess = ciudadDetectada ?? raw.slice(0, 80).trim()
    const prodPref = obtenerProductoPreferido(
      catalogoProductos,
      raw,
      historialUsuario,
      ultimoProductoId ?? null,
    )
    if (prodPref && ciudadGuess) {
      const e = estimarEntregaHumana(prodPref, ciudadGuess, mapaCoords)
      const texto =
        `Perfecto — estoy tomando tu mensaje como **${ciudadGuess}**. ` +
        `La **${prodPref.nombre}** podría llegar en torno **${e.diasMin}–${e.diasMax} días hábiles** partiendo desde **${prodPref.ciudadVendedor ?? 'el punto de despacho registrado'}** (${e.kmTxt}). ` +
        `Es una **simulación local** pensada sólo como guía rápida.`
      convCiudad = ciudadGuess
      convUlt = prodPref.id
      return {
        mensajeBot: { role: 'bot', tipo: 'texto', texto },
        nextEsperando: false,
        ciudadCliente: convCiudad,
        ultimoProductoId: convUlt,
      }
    }
  }

  if (/\b(hay\s+env[ií]os|mandan\s+a|llevan\s+hasta)\b/i.test(lower) && ciudadDetectada) {
    const prodPref =
      obtenerProductoPreferido(catalogoProductos, raw, historialUsuario, ultimoProductoId ?? null) ?? catalogoProductos[0]
    convUlt = prodPref.id
    const { diasMin, diasMax, kmTxt } = estimarEntregaHumana(prodPref, ciudadDetectada, mapaCoords)
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'producto',
        texto:
          `Sí cubrimos esa **consulta ficticia** dentro de esta demo 👋 Trabajaría con despacho nacional simulado. ` +
          `Tomando ejemplo con **${prodPref.nombre}** enviándose desde **${prodPref.ciudadVendedor}**, el tramo medio hacia **${ciudadDetectada}** estaría sobre **${diasMin}–${diasMax} días hábiles** (${kmTxt}).`,
        productoDestacado: prodPref,
        similares: obtenerSimilares(prodPref, catalogoProductos, 3),
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  if (!esperandoUbicacion && (ciudadDetectada || /\b(soy de|vivo en)\b/i.test(raw))) {
    /** Frases típicas: “soy de Medellín…” */
    const ciudadLbl = ciudadDetectada ?? ciudadCliente
    if (ciudadLbl) {
      const prodPref =
        obtenerProductoPreferido(catalogoProductos, raw, historialUsuario, ultimoProductoId ?? null) ?? catalogoProductos[1]
      const { diasMin, diasMax } = estimarEntregaHumana(prodPref, ciudadLbl, mapaCoords)
      /** Ejemplo cercano pedido usuario */
      let textoEjemploExtra = ''
      if (/barranquilla/i.test(ciudadLbl)) {
        const ar = catalogoProductos.find((p) => obtenerPueblo(p) === 'Arhuaca')
        if (ar) {
          const eAr = estimarEntregaHumana(ar, 'Barranquilla', mapaCoords)
          textoEjemploExtra = ` Como referencia, **${ar.nombre}** podría tardar algo como **${eAr.diasMin} días hábiles** hacia Barranquilla desde **${ar.ciudadVendedor ?? 'Santa Marta'}** en nuestra tabla simulada.`
        }
      }
      convUlt = prodPref.id
      return {
        mensajeBot: {
          role: 'bot',
          tipo: 'producto',
          texto:
            `¡Qué gusto conocer tu ubicación (${ciudadLbl})! Mantengo ese dato sólo durante esta sesión de chat. ` +
            `Tomando **${prodPref.nombre}** desde **${prodPref.ciudadVendedor ?? 'Ciudad despacho ficticia'}**, hablaría en demo de **${diasMin}–${diasMax}** días hábiles de entrega aproximada.` +
            textoEjemploExtra +
            `\n\nSi tienes alguna línea específica (Wiwa/Kogui/…) la afinamos.`,
          productoDestacado: prodPref,
          similares: obtenerSimilares(prodPref, catalogoProductos, 2),
        },
        nextEsperando: false,
        ciudadCliente: convCiudad,
        ultimoProductoId: convUlt,
      }
    }
  }

  if (
    /\b(ubicaci[oó]n|ubicado|direcci[oó]n|ciudad\b|donde vivo|vivo en ciudad desconocida)\b/i.test(lower) ||
    lower.includes('envio a mi casa')
  ) {
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'texto',
        texto:
          'Para estimar mejor el **viaje ficticio**, cuéntame con una sola ciudad (por ejemplo: **“Barranquilla”**). También funciona algo como **“soy de Medellín”**.',
      },
      nextEsperando: true,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  if (/\b(env[ií]os?|env[ií]o|entrega|plazo|demora|cu[aá]nto tarda|llegada)\b/i.test(lower)) {
    const prodPref =
      obtenerProductoPreferido(catalogoProductos, raw, historialUsuario, ultimoProductoId ?? null) ?? catalogoProductos[0]
    let extra = ''
    if (ciudadActivaParaEntrega) {
      const e = estimarEntregaHumana(prodPref, ciudadActivaParaEntrega, mapaCoords)
      extra = `\n\nCon tu ciudad (${ciudadActivaParaEntrega}) en mente estimo **${e.diasMin}–${e.diasMax} días hábiles** usando **distancia Haversine aprox.** entre **${prodPref.ciudadVendedor}** y esa ciudad (${e.kmTxt}).`
    } else extra = '\n\nSi me cuentas **ciudad**, te doy algo más cercano tipo “Barranquilla ≈ ~2–3 días” en esta tabla simulada.'
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'texto',
        texto:
          `Los **timings en esta pantalla demo** parten de unos **${prodPref.tiempoEnvioBaseDias ?? 2} días base** típicamente según la ubicación declarada por el vendedor en **${prodPref.ciudadVendedor ?? 'Colombia'}**.` +
          extra,
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  if (/\b(precio|cu[aá]nto vale|valor de|invertir|cuesta)\b/i.test(lower)) {
    const { best } = encontrarMejorProducto(catalogoProductos, raw)
    if (best && scoreCoincidenciaProducto(best, raw) >= 5) {
      return {
        mensajeBot: {
          role: 'bot',
          tipo: 'producto',
          texto:
            `El modelo que más coincide con esa pregunta es **${best.nombre}**, con **${formatPrecio(best.precio)} COP** dentro de nuestra muestra.`,
          productoDestacado: best,
          similares: obtenerSimilares(best, catalogoProductos, 2),
        },
        nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
      }
    }
    const minP = catalogoProductos.reduce((acc, x) => (x.precio < acc ? x.precio : acc), catalogoProductos[0]?.precio ?? 0)
    const maxP = catalogoProductos.reduce((acc, x) => (x.precio > acc ? x.precio : acc), catalogoProductos[0]?.precio ?? 0)
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'texto',
        texto: `Aquí muevo precios sólo dentro del **catálogo local**: el rango ahora mismo va de **${formatPrecio(minP)} – ${formatPrecio(maxP)} COP**. dime **familia (“Arhuaca…”)** o **nombre corto (“Aluna”)** si quieres precisión exacta.`,
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  if (/\b(disponible|hay stock|hay existencias|agotado|unidades disponibles)\b/i.test(lower)) {
    const { best } = encontrarMejorProducto(catalogoProductos, raw)
    if (best && scoreCoincidenciaProducto(best, raw) >= 4) {
      return {
        mensajeBot: {
          role: 'bot',
          tipo: 'texto',
          texto: `${textoStock(best)}\nEl anunciante indica ubicación **${best.ciudadVendedor}, ${best.departamento ?? 'CO'}**.`,
        },
        nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
      }
    }
    const agotados = catalogoProductos.filter((x) => Number(x.stock || 0) <= 0)
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'texto',
        texto: `En esta demo simulamos existencias: **${catalogoProductos.length - agotados.length} de ${catalogoProductos.length}** referencias tienen stock mayor que cero.`,
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  if (
    /\b(similar|parecido|alternativa|otro como|igual que|recomienda|cual es mejor|cu[aá]l me recomiendas|por cu[aá]l empezarias)\b/i.test(lower)
  ) {
    const pivot = obtenerProductoPreferido(
      catalogoProductos,
      raw,
      historialUsuario,
      ultimoProductoId ?? null,
    )
    if (pivot) {
      const similares = obtenerSimilares(pivot, catalogoProductos, 3)
      const intro =
        /\b(si no s[eé]|no\s+s[eé]|inspiraci[oó]n|sorprendeme)\b/i.test(lower)
          ? 'Si quieres un punto neutro antes de explorar:'
          : 'Con tu conversación usaría esta pieza como ancla:'
      return {
        mensajeBot: {
          role: 'bot',
          tipo: 'producto',
          texto: `${intro}\n\n**${pivot.nombre}**\nPrecio demo: ${formatPrecio(pivot.precio)}.`,
          productoDestacado: pivot,
          similares,
        },
        nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
      }
    }
    const aleatorias = shuffleMezcla([...catalogoProductos]).slice(
      0,
      Math.min(Math.max(catalogoProductos.length, 3), 3),
    )
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'recomendaciones',
        texto:
          'Puedes arrancar con estas **tres mochilas** muy distintas y luego afinamos si buscas ergonomía urbana versus piezas más contundentes.',
        recomendaciones: aleatorias,
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  if (/^(hola|buenas|buenos|hey|saludos)\b/i.test(raw.trim()) && raw.length < 64) {
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'texto',
        texto:
          '¡Hola! ¿Buscamos **familia** (**Kogui / Arhuaca / Wiwa / Kankuama**), ves **precio** rápido, o dime **tu ciudad** para proyectar despacho?',
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  const { best, score } = encontrarMejorProducto(catalogoProductos, raw)
  if (best && score >= 8) {
    convUlt = best.id
    return emit(
      mensajeProductoDetalladoBot(
        best,
        catalogoProductos,
        `Encuentro muy buena correlación textual con **${best.nombre}**.`,
        convCiudad ?? undefined,
        mapaCoords,
      ),
      false,
    )
  }
  if (best && score >= 4) {
    convUlt = best.id
    return emit(
      mensajeProductoDetalladoBot(
        best,
        catalogoProductos,
        `Te sugiero revisar **${best.nombre}**: es la coincidencia difusa mejor puntuada.`,
        convCiudad ?? undefined,
        mapaCoords,
      ),
      false,
    )
  }

  const sugerencias = filtrarProductosPorNombreParcial(catalogoProductos, raw)
  if (sugerencias.length > 0) {
    convUlt = sugerencias[0].id ?? convUlt
    return {
      mensajeBot: {
        role: 'bot',
        tipo: 'recomendaciones',
        texto: 'Creo estar cerca pero no encontré todas las variantes léxicas exactas:',
        recomendaciones: sugerencias.slice(0, Math.min(sugerencias.length, 5)),
      },
      nextEsperando: false,
      ciudadCliente: convCiudad,
      ultimoProductoId: convUlt,
    }
  }

  return {
    mensajeBot: {
      role: 'bot',
      tipo: 'texto',
      texto:
        'Si quieres, reformula usando **familia** (**Kogui**, **Arhuaca**, **Wiwa**, **Kankuama**), un **nombre** parcial, **ciudad**, **precio**, **stock** o pregunta directa (**“¿qué productos tienes?”**).',
    },
    nextEsperando: false,
    ciudadCliente: convCiudad,
    ultimoProductoId: convUlt,
  }
}

function formatoHoraChat(ts) {
  if (ts == null) return ''
  try {
    return new Intl.DateTimeFormat('es-CO', { hour: '2-digit', minute: '2-digit' }).format(new Date(ts))
  } catch {
    return ''
  }
}

function BubbleTypewriter({ texto, activar, renderConDestacados, alCompletar }) {
  const [visible, setVisible] = useState('')
  const fin = useRef(alCompletar)
  fin.current = alCompletar
  useEffect(() => {
    if (!texto) {
      setVisible('')
      return undefined
    }
    if (!activar) {
      setVisible(texto)
      queueMicrotask(() => fin.current?.())
      return undefined
    }
    setVisible('')
    let i = 0
    const n = texto.length
    const salto = n > 420 ? Math.max(2, Math.round(n / 260)) : 1
    const cada = n > 420 ? 8 : 17
    const id = window.setInterval(() => {
      i = Math.min(n, i + salto)
      setVisible(texto.slice(0, i))
      if (i >= n) {
        window.clearInterval(id)
        fin.current?.()
      }
    }, cada)
    return () => window.clearInterval(id)
  }, [texto, activar])
  const curs = activar && visible.length < texto.length
  return (
    <>
      {renderConDestacados(visible)}
      {curs ? <span className="chat-typewriter-cursor" aria-hidden /> : null}
    </>
  )
}

function App() {
  const [vista, setVista] = useState('eleccion')
  const [tipoUsuario, setTipoUsuario] = useState(null)
  const [form, setForm] = useState(initialForm)
  const [mensajeExito, setMensajeExito] = useState(false)

  const [productos, setProductos] = useState(crearProductosEjemplo)
  const [carrito, setCarrito] = useState([])
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [toastCarrito, setToastCarrito] = useState(null)
  const [toastSaliente, setToastSaliente] = useState(false)
  const [toastNonce, setToastNonce] = useState(0)

  const [chatAbierto, setChatAbierto] = useState(false)
  const [mensajesChat, setMensajesChat] = useState([])
  const [inputChat, setInputChat] = useState('')
  const [esperandoUbicacion, setEsperandoUbicacion] = useState(false)
  const [ubicacionClienteChat, setUbicacionClienteChat] = useState(null)
  const [ultimoProductoChatId, setUltimoProductoChatId] = useState(null)
  const [chatIATyping, setChatIATyping] = useState(false)
  const chatScrollRef = useRef(null)

  const [filtroBusqueda, setFiltroBusqueda] = useState('')
  const [filtroCatalogo, setFiltroCatalogo] = useState('todas')
  const [precioMin, setPrecioMin] = useState('')
  const [precioMax, setPrecioMax] = useState('')
  const [soloVendedor, setSoloVendedor] = useState(false)
  const [editandoPrecioId, setEditandoPrecioId] = useState(null)
  const [draftPrecio, setDraftPrecio] = useState('')

  const [registroUbicaciones, setRegistroUbicaciones] = useState(construirRegistroUbicacionesSemilla)
  const mapaCoords = useMemo(() => mergeMapaCoordsDesdeRegistro(registroUbicaciones), [registroUbicaciones])

  /** Ciudad donde el comprador declaró estar (registro demo). Se usa como sugerencia en checkout. */
  const [ubicacionComprador, setUbicacionComprador] = useState(null)

  const [pestanaTienda, setPestanaTienda] = useState('tienda')
  const [productoModalId, setProductoModalId] = useState(null)
  const [busquedaFoco, setBusquedaFoco] = useState(false)

  /** `null | { modo: 'linea'|'carrito'; lineas: { productId, nombre, precioUnitario, cantidad }[] }` */
  const [checkoutContext, setCheckoutContext] = useState(null)
  const [checkoutPago, setCheckoutPago] = useState('tarjeta')
  const [checkoutDireccion, setCheckoutDireccion] = useState('')
  const [checkoutCiudad, setCheckoutCiudad] = useState('')

  const [pedidos, setPedidos] = useState([])

  const abrirFormulario = (tipo) => {
    setTipoUsuario(tipo)
    setForm(initialForm)
    setMensajeExito(false)
    setVista('formulario')
  }

  const volverAEleccion = () => {
    setVista('eleccion')
    setTipoUsuario(null)
    setForm(initialForm)
    setMensajeExito(false)
    setCheckoutContext(null)
    setProductoModalId(null)
    setPestanaTienda('tienda')
  }

  const irAlMarketplace = () => {
    setCarrito([])
    setCarritoAbierto(false)
    setVista('marketplace')
  }

  const toggleEtiquetaVendedor = (etiqueta) => {
    setForm((prev) => {
      const next = new Set(prev.etiquetasVendedor)
      if (next.has(etiqueta)) next.delete(etiqueta)
      else next.add(etiqueta)
      return { ...prev, etiquetasVendedor: [...next] }
    })
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    if (name === 'precioProducto') {
      if (value === '' || value === '-') {
        setForm((prev) => ({ ...prev, precioProducto: value }))
        return
      }
      const num = Number(value)
      if (!Number.isNaN(num) && num < 0) return
      setForm((prev) => ({ ...prev, precioProducto: value }))
      return
    }
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const eliminarLineaCarrito = (productId) => {
    setCarrito((prev) => prev.filter((l) => l.productId !== productId))
  }

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const idx = prev.findIndex((l) => l.productId === producto.id)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = { ...next[idx], cantidad: next[idx].cantidad + 1 }
        return next
      }
      return [
        ...prev,
        {
          productId: producto.id,
          nombre: producto.nombre,
          precioUnitario: producto.precio,
          cantidad: 1,
        },
      ]
    })
    setToastSaliente(false)
    setToastNonce((n) => n + 1)
    setToastCarrito('Producto añadido al carrito')
  }

  useEffect(() => {
    if (!toastCarrito) return undefined
    const t1 = setTimeout(() => setToastSaliente(true), 2400)
    const t2 = setTimeout(() => {
      setToastCarrito(null)
      setToastSaliente(false)
    }, 3000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [toastCarrito, toastNonce])

  useEffect(() => {
    if (!chatAbierto) return
    let cancel = false
    const timers = []

    timers.push(
      window.setTimeout(() => {
        if (cancel) return
        setMensajesChat((prev) => {
          if (prev.length > 0) return prev
          return [
            {
              id: `bw1-${Date.now()}`,
              role: 'bot',
              tipo: 'texto',
              texto:
                '¡Hola! Soy **TejIA Assistant** ☺️ Esta demo muestra sólo **mochilas Kogui · Arhuaca · Wiwa · Kankuama** con ubicación ficticia por artesano, **precios en COP**, **stock simulado** y **envíos aproximados** según ciudad.',
              ts: Date.now(),
              typingEffect: true,
            },
          ]
        })
      }, 380),
    )
    timers.push(
      window.setTimeout(() => {
        if (cancel) return
        setMensajesChat((prev) => {
          if (prev.length >= 2) return prev
          if (prev.length === 0) return prev
          return [
            ...prev,
            {
              id: `bw2-${Date.now()}`,
              role: 'bot',
              tipo: 'texto',
              texto:
                'Ejemplos: **“quiero una mochila kogui”**, **“muéstrame mochilas arhuacas”**, **“cuál es la más barata”**, **“soy de Medellín”** o **“hay envíos a Barranquilla”**.',
              ts: Date.now(),
              typingEffect: true,
            },
          ]
        })
      }, 1380),
    )

    return () => {
      cancel = true
      timers.forEach((tid) => window.clearTimeout(tid))
    }
  }, [chatAbierto])

  useEffect(() => {
    if (!chatAbierto) setEsperandoUbicacion(false)
  }, [chatAbierto])

  useEffect(() => {
    if (!chatAbierto) return
    const el = chatScrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [mensajesChat, chatAbierto, chatIATyping])

  const finalizarEfectoEscritura = (idMsg) => {
    setMensajesChat((prev) =>
      prev.map((m) => (m.id === idMsg ? { ...m, typingEffect: false } : m)),
    )
  }

  const enviarMensajeChat = (e) => {
    e.preventDefault()
    const t = inputChat.trim()
    if (!t || chatIATyping) return

    const historialUsuario = mensajesChat
      .filter((m) => m.role === 'user')
      .slice(-10)
      .map((m) => m.texto)

    const uid = `u-${Date.now()}`
    const tsUser = Date.now()
    setMensajesChat((prev) => [
      ...prev,
      { id: uid, role: 'user', tipo: 'texto', texto: t, ts: tsUser },
    ])
    setInputChat('')
    setChatIATyping(true)

    window.setTimeout(() => {
      const resultado = procesarMensajeChatbot(t, productos, {
        esperandoUbicacion,
        ciudadCliente: ubicacionClienteChat,
        ultimoProductoId: ultimoProductoChatId,
        historialUsuario: [...historialUsuario, t],
        mapaCoords,
        registroUbicaciones,
        productosResultadoBusqueda: productosFiltrados,
        pedidos,
      })

      if (resultado.ciudadCliente) {
        let etiquetaSesion = resultado.ciudadCliente
        setRegistroUbicaciones((prev) => {
          const { registro, etiqueta } = fusionarUbicacionEnRegistro(prev, resultado.ciudadCliente)
          etiquetaSesion = etiqueta || resultado.ciudadCliente
          return registro
        })
        setUbicacionClienteChat(etiquetaSesion)
      } else {
        setUbicacionClienteChat(resultado.ciudadCliente ?? null)
      }

      setEsperandoUbicacion(resultado.nextEsperando)
      setUltimoProductoChatId(resultado.ultimoProductoId ?? null)

      if (resultado.abrirModalProductoId) {
        setProductoModalId(resultado.abrirModalProductoId)
        document.getElementById(`marketplace-product-${resultado.abrirModalProductoId}`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
      }

      const bid = `b-${Date.now()}`
      const tsBot = Date.now()
      setMensajesChat((prev) => [
        ...prev,
        {
          ...resultado.mensajeBot,
          id: bid,
          role: 'bot',
          ts: tsBot,
          typingEffect: true,
        },
      ])
      setChatIATyping(false)
    }, 460 + Math.min(620, Math.floor(t.length * 28)))
  }

  const irAProductoDesdeChat = (productId) => {
    setChatAbierto(false)
    requestAnimationFrame(() => {
      setProductoModalId(productId)
      document.getElementById(`marketplace-product-${productId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    })
  }

  const totalCarrito = carrito.reduce((acc, l) => acc + l.precioUnitario * l.cantidad, 0)
  const cantidadItemsCarrito = carrito.reduce((acc, l) => acc + l.cantidad, 0)

  const productosFiltrados = useMemo(() => {
    const q = filtroBusqueda.trim()
    const nq = normalizarTexto(q)
    const minV = precioMin === '' ? null : Number(precioMin)
    const maxV = precioMax === '' ? null : Number(precioMax)
    return productos.filter((p) => {
      if (nq) {
        const nn = normalizarTexto(p.nombre)
        if (nn.includes(nq)) {
          /** coincide por nombre compacto */
        } else if (nq.length <= 8 && filtrarProductosPorNombreParcial([p], q).length) {
          /** subcadenas tipo “kog”, “arhu” sobre el nombre del producto */
        } else {
          const blob = normalizarTexto(
            `${p.nombre} ${p.descripcion} ${p.categoria || ''} ${p.origen || ''} ${p.infoCultural || ''} ${p.etiquetaCultural || ''} ${p.ciudadVendedor || ''} ${p.departamento || ''} ${(p.etiquetas || []).join(' ')} ${p.etiquetaArtesanal || ''}`,
          )
          const toks = tokenizar(q)
          if (!blob.includes(nq) && !toks.some((t) => blob.includes(t))) return false
        }
      }
      if (!productoCumpleFiltroNicho(p, filtroCatalogo)) return false
      if (minV !== null && !Number.isNaN(minV) && p.precio < minV) return false
      if (maxV !== null && !Number.isNaN(maxV) && p.precio > maxV) return false
      if (soloVendedor && !p.esPublicacionPropia) return false
      return true
    })
  }, [
    productos,
    filtroBusqueda,
    filtroCatalogo,
    precioMin,
    precioMax,
    soloVendedor,
  ])

  const productoModalSeleccionado = useMemo(
    () => productos.find((x) => x.id === productoModalId) ?? null,
    [productos, productoModalId],
  )

  const ciudadClienteParaEstimulos = ubicacionComprador ?? ubicacionClienteChat ?? null
  const entregaEtaModalProducto =
    productoModalSeleccionado && ciudadClienteParaEstimulos ?
      estimarEntregaHumana(productoModalSeleccionado, ciudadClienteParaEstimulos, mapaCoords)
    : null

  const busquedaSugerencias = useMemo(() => {
    const q = filtroBusqueda.trim()
    if (q.length < 2) return []
    const pool = q.length <= 14 ? productosFiltrados : filtrarProductosPorNombreParcial(productos, q)
    return pool.slice(0, 10)
  }, [filtroBusqueda, productosFiltrados, productos])

  const abrirModalProductoPorId = (id) => {
    setProductoModalId(id)
    document.getElementById(`marketplace-product-${id}`)?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
  }

  const iniciarCheckoutConLineas = (lineasRaw) => {
    const lineas = (lineasRaw || []).filter((l) => l && Number(l.cantidad) > 0)
    if (!lineas.length) return
    const ciudadSugerida = ubicacionComprador ?? ubicacionClienteChat ?? checkoutCiudad
    setCheckoutContext({ lineas })
    setCheckoutCiudad(ciudadSugerida || '')
    setCheckoutPago('tarjeta')
    setCarritoAbierto(false)
    setProductoModalId(null)
    setPestanaTienda('checkout')
  }

  const iniciarCheckoutUnProducto = (p) =>
    iniciarCheckoutConLineas([{ productId: p.id, nombre: p.nombre, precioUnitario: p.precio, cantidad: 1 }])

  const iniciarCheckoutCarritoCompleto = () => {
    if (!carrito.length) return
    iniciarCheckoutConLineas(carrito.map((l) => ({ ...l })))
  }

  const cerrarCheckoutYVolver = () => {
    setCheckoutContext(null)
    setPestanaTienda('tienda')
  }

  const finalizarCheckoutSimulado = () => {
    if (!checkoutContext?.lineas?.length) return
    const ciudadIn = checkoutCiudad.trim()
    const dir = checkoutDireccion.trim()
    if (!ciudadIn || !dir) {
      window.alert('Completa ciudad (amplia) y dirección general para confirmar el envío ficticio.')
      return
    }
    const fusion = fusionarUbicacionEnRegistro(registroUbicaciones, ciudadIn)
    const ciudadCanon = fusion.etiqueta || etiquetaBonitaCiudadDesdeEntrada(ciudadIn)
    const coordsEntregaSim = mergeMapaCoordsDesdeRegistro(fusion.registro)

    const lineasFmt = checkoutContext.lineas.map((ln) => {
      const pu = Number(ln.precioUnitario)
      const cant = Number(ln.cantidad) || 0
      return {
        productId: ln.productId,
        nombre: ln.nombre,
        cantidad: cant,
        precioUnitario: pu,
        totalLinea: pu * cant,
      }
    })
    const totalOrden = lineasFmt.reduce((acc, l) => acc + l.totalLinea, 0)

    const productoPivot = productos.find((prd) => prd.id === lineasFmt[0].productId)
    let entregaVentana = `${productoPivot?.tiempoEnvioBaseDias ?? 2}–${(productoPivot?.tiempoEnvioBaseDias ?? 2) + 2} días hábiles (sim.)`
    let tiempoRestanteTexto = 'La entrega ficticia usará despacho nacional desde el anuncio actual.'
    if (productoPivot) {
      const e = estimarEntregaHumana(productoPivot, ciudadCanon, coordsEntregaSim)
      entregaVentana = `${e.diasMin}–${e.diasMax} días hábiles (sim.)`
      const kmHumano =
        e.km != null ? `${e.km} km (aprox.)` : 'radio nacional aprox.'
      tiempoRestanteTexto = `Quedan aprox. ${e.diasMin}–${e.diasMax} días hábiles hacia ${ciudadCanon}; distancia simulada: ${kmHumano}.`
    }

    const estadosCiclo = ['En preparación', 'En camino', 'Entregado próximamente']
    const estadoIdx = pedidos.length % estadosCiclo.length
    const estadoPedido = estadosCiclo[estadoIdx]

    const idOrden =
      typeof crypto !== 'undefined' && crypto.randomUUID ?
        crypto.randomUUID().slice(0, 8).toUpperCase()
      : String(Date.now()).slice(-6)

    let fechaLbl = ''
    try {
      fechaLbl = new Intl.DateTimeFormat('es-CO', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date())
    } catch {
      fechaLbl = new Date().toLocaleString('es-CO')
    }

    const metodosLabel = {
      tarjeta: 'Tarjeta',
      pse: 'PSE',
      nequi: 'Nequi',
      daviplata: 'Daviplata',
    }

    const nuevoPedido = {
      id: `ORD-${idOrden}`,
      lineas: lineasFmt,
      total: totalOrden,
      ciudadEntrega: ciudadCanon,
      direccionGeneral: dir,
      metodoPago: metodosLabel[checkoutPago] ?? checkoutPago,
      estadoPedido,
      entregaVentana,
      fechaSimulada: fechaLbl,
      tiempoRestanteTexto,
    }

    const idsCheckout = new Set(lineasFmt.map((l) => l.productId))
    setPedidos((prev) => [nuevoPedido, ...prev])
    setCarrito((prev) => prev.filter((ln) => !idsCheckout.has(ln.productId)))
    setRegistroUbicaciones(fusion.registro)
    setCheckoutContext(null)
    setPestanaTienda('pedidos')
    setToastNonce((n) => n + 1)
    setToastSaliente(false)
    setToastCarrito('Tu compra ha sido registrada exitosamente.')
  }

  const iniciarEdicionPrecio = (p) => {
    setEditandoPrecioId(p.id)
    setDraftPrecio(String(p.precio))
  }

  const guardarPrecioVendedor = (productId) => {
    const n = Number(draftPrecio)
    if (Number.isNaN(n) || n < 0) return
    setProductos((prev) => prev.map((x) => (x.id === productId ? { ...x, precio: n } : x)))
    setCarrito((prev) =>
      prev.map((l) => (l.productId === productId ? { ...l, precioUnitario: n } : l)),
    )
    setEditandoPrecioId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const datos =
      tipoUsuario === 'vendedor'
        ? {
            tipo: 'vendedor',
            nombre: form.nombre,
            correo: form.correo,
            edad: form.edad,
            contraseña: form.contraseña,
            producto: form.producto,
            caracteristicas: form.caracteristicas,
            precioProducto: form.precioProducto,
            categoriaProducto: form.categoriaProducto,
            etiquetasVendedor: form.etiquetasVendedor,
            ciudadVendedorProducto: form.ciudadVendedorProducto.trim(),
            regionDepartamentoProducto: form.regionDepartamentoProducto.trim(),
          }
        : {
            tipo: 'comprador',
            nombre: form.nombre,
            correo: form.correo,
            edad: form.edad,
            contraseña: form.contraseña,
            ciudadComprador: form.ciudadComprador.trim(),
          }
    console.log('Registro (solo cliente):', datos)

    if (tipoUsuario === 'vendedor') {
      if (!form.categoriaProducto) {
        console.warn('Selecciona una categoría para el producto.')
        return
      }
      if (form.etiquetasVendedor.length === 0) {
        console.warn('Selecciona al menos una comunidad declarada (Kogui · Arhuaca · Wiwa · Kankuama).')
        return
      }
      const precioNum = Number(form.precioProducto)
      if (Number.isNaN(precioNum) || precioNum < 0) {
        console.warn('Precio inválido: debe ser un número mayor o igual a 0.')
        return
      }
      const ciudadVRaw = form.ciudadVendedorProducto.trim()
      const departamentoManual = form.regionDepartamentoProducto.trim()
      if (!ciudadVRaw || !departamentoManual) {
        console.warn('Indica la ciudad/región donde despachará el artículo (solo ubicación amplia).')
        return
      }

      let ciudadV = ciudadVRaw
      setRegistroUbicaciones((prev) => {
        const { registro, etiqueta } = fusionarUbicacionEnRegistro(prev, ciudadVRaw)
        ciudadV = etiqueta || etiquetaBonitaCiudadDesdeEntrada(ciudadVRaw)
        return registro
      })

      const nuevoId =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? `pub-${crypto.randomUUID()}`
          : `pub-${Date.now()}`
      const ordenPueblo = ['Kogui', 'Arhuaca', 'Wiwa', 'Kankuama']
      const pueblosSel = ordenPueblo.filter((x) => form.etiquetasVendedor.includes(x))
      const puebloPrincipal = pueblosSel[0] ?? 'Kogui'
      const departamento = departamentoManual
      const tiempoBase = 2 + (hashString(`${ciudadV}|${departamento}`) % 2)
      const etiquetaArtesanal = `Mochila ${puebloPrincipal} · (${ciudadV})`
      const nuevoProducto = {
        id: nuevoId,
        nombre: form.producto.trim(),
        descripcion: form.caracteristicas.trim(),
        precio: precioNum,
        esPublicacionPropia: true,
        categoria: form.categoriaProducto,
        ciudadVendedor: ciudadV,
        departamento,
        tiempoEnvioBaseDias: tiempoBase,
        stock: 5 + (hashString(`${nuevoId}-stock`) % 9),
        origen: `Publicación demo · comunidad declarada · ${puebloPrincipal}`,
        infoCultural:
          'En esta vista el vendedor certifica trabajo colombiano; TejIA te recuerda verificar historia y reciprocidad antes de cualquier compromiso económico serio fuera del prototipo.',
        etiquetaCultural: `Declaración territorial demo: comunidad fuente **${puebloPrincipal}** — valida soporte textual con vínculos de confianza reales.`,
        etiquetaArtesanal,
        etiquetas: [puebloPrincipal],
        esArtesanalIndigena: true,
        imagen: null,
      }
      setProductos((prev) => [nuevoProducto, ...prev])
      setForm(initialForm)
      setMensajeExito(false)
      setTipoUsuario('vendedor')
      setPestanaTienda('tienda')
      setCheckoutContext(null)
      setVista('marketplace')
      return
    }

    const ciudadCx = form.ciudadComprador.trim()
    if (!ciudadCx) {
      console.warn('Escribe tu ciudad o región (ej. Bucaramanga, Antioquia) para ubicar despachos simulados.')
      return
    }
    let ubicacionSesionComprador = ciudadCx
    setRegistroUbicaciones((prev) => {
      const { registro, etiqueta } = fusionarUbicacionEnRegistro(prev, ciudadCx)
      ubicacionSesionComprador = etiqueta || etiquetaBonitaCiudadDesdeEntrada(ciudadCx)
      return registro
    })
    setUbicacionComprador(ubicacionSesionComprador)

    setMensajeExito(true)
  }

  const inputClass =
    'w-full rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-3 text-zinc-900 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/25 dark:border-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-amber-600'

  const labelClass = 'mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300'

  const renderConDestacados = (texto) => {
    if (!texto) return null
    const partes = texto.split(/\*\*/)
    return partes.map((parte, i) =>
      i % 2 === 1 ? (
        <strong key={`h-${i}`} className="font-semibold text-amber-200">
          {parte}
        </strong>
      ) : (
        <span key={`t-${i}`}>{parte}</span>
      ),
    )
  }

  return (
    <>
      <style>{`
        @keyframes appFadeInUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .app-view-enter {
          animation: appFadeInUp 0.4s ease-out forwards;
        }
        @keyframes appCartLineIn {
          from {
            opacity: 0;
            transform: translateX(-6px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .app-cart-line {
          animation: appCartLineIn 0.28s ease-out forwards;
        }
        @keyframes appChatFabPulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(180, 83, 9, 0.4);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(180, 83, 9, 0);
          }
        }
        .app-weave-overlay {
          background-image:
            repeating-linear-gradient(
              -32deg,
              transparent,
              transparent 5px,
              rgba(254, 243, 199, 0.03) 5px,
              rgba(254, 243, 199, 0.03) 6px
            ),
            repeating-linear-gradient(
              32deg,
              transparent,
              transparent 5px,
              rgba(120, 53, 15, 0.04) 5px,
              rgba(120, 53, 15, 0.04) 6px
            );
        }
        .app-chat-fab {
          animation: appChatFabPulse 2.8s ease-in-out infinite;
        }
        @keyframes appChatPanelIn {
          from {
            opacity: 0;
            transform: translateY(22px) scale(0.94);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .app-chat-panel-open {
          animation: appChatPanelIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {vista === 'marketplace' && (
        <div className="relative min-h-screen bg-gradient-to-b from-stone-950 via-zinc-950 to-stone-900 text-zinc-100">
          <div className="pointer-events-none fixed inset-0">
            <div
              className="absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  'radial-gradient(ellipse 90% 70% at 50% -25%, rgba(180, 83, 9, 0.18), transparent), radial-gradient(ellipse 60% 45% at 100% 10%, rgba(87, 83, 78, 0.35), transparent), radial-gradient(ellipse 50% 40% at 0% 80%, rgba(120, 53, 15, 0.12), transparent)',
              }}
            />
            <div className="absolute inset-0 opacity-50 app-weave-overlay" />
          </div>

          <header className="sticky top-0 z-40 border-b border-amber-950/40 bg-stone-950/85 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-700 via-amber-800 to-stone-900 text-lg font-bold text-amber-50 shadow-lg shadow-amber-900/40 ring-1 ring-amber-600/30">
                  <img src={logo} alt="TejIA Market" className="h-12 w-12 rounded-full object-cover shadow-lg" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold tracking-tight text-white">TejIA Market</p>
                  <p className="truncate text-xs text-amber-200/50">Kogui · Arhuaca · Wiwa · Kankuama · envíos simulados</p>
                </div>
              </div>
                </div >
              

              <div className="relative hidden min-w-[200px] max-w-xl flex-1 px-3 md:block">
                <span className="pointer-events-none absolute left-10 top-1/2 z-10 -translate-y-1/2 text-stone-500" aria-hidden>
                  ⌕
                </span>
                <input
                  type="search"
                  role="searchbox"
                  value={filtroBusqueda}
                  onFocus={() => setBusquedaFoco(true)}
                  onBlur={() => window.setTimeout(() => setBusquedaFoco(false), 170)}
                  onChange={(e) => setFiltroBusqueda(e.target.value)}
                  placeholder="Buscar en tiempo real · kog, arhu, Wiwa…"
                  className="w-full rounded-full border border-amber-900/35 bg-stone-900/90 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-stone-600 focus:border-amber-600/55 focus:ring-2 focus:ring-amber-700/25"
                  aria-autocomplete="list"
                  aria-controls="lista-sugerencias-header"
                  autoComplete="off"
                />
                {busquedaFoco && busquedaSugerencias.length ? (
                  <div
                    id="lista-sugerencias-header"
                    className="app-view-enter absolute top-full z-50 mt-2 max-h-80 w-full overflow-y-auto rounded-2xl border border-amber-900/35 bg-stone-950/98 py-2 shadow-2xl shadow-black/50 backdrop-blur-xl"
                  >
                    <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-amber-500/80">
                      Coincidencias en catálogo
                    </p>
                    {busquedaSugerencias.map((s) => (
                      <button
                        key={`sb-${s.id}`}
                        type="button"
                        className="flex w-full items-start gap-3 px-3 py-2.5 text-left text-sm transition hover:bg-white/[0.05]"
                        onMouseDown={(ev) => ev.preventDefault()}
                        onClick={() => {
                          setFiltroBusqueda(s.nombre)
                          setBusquedaFoco(false)
                          abrirModalProductoPorId(s.id)
                        }}
                      >
                        <span className="text-lg shrink-0" aria-hidden>
                          🎒
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-white">{s.nombre}</span>
                          <span className="block text-xs text-emerald-400">{formatPrecio(s.precio)}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={volverAEleccion}
                  className="rounded-xl border border-amber-900/35 px-3 py-2 text-xs font-medium text-stone-300 transition hover:border-amber-600/50 hover:bg-amber-950/30"
                  title="Volver al inicio de sesión"
                >
                  <span className="sm:hidden" aria-hidden>
                    ⌂
                  </span>
                  <span className="hidden sm:inline">Cambiar cuenta</span>
                </button>
                <div className="relative flex items-center gap-2 sm:gap-3">
                  {cantidadItemsCarrito > 0 && (
                    <div className="hidden min-w-0 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1.5 text-right sm:block">
                      <p className="text-[10px] font-medium uppercase tracking-wide text-emerald-500/90">
                        Total
                      </p>
                      <p className="truncate text-sm font-bold text-emerald-300">{formatPrecio(totalCarrito)}</p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setCarritoAbierto((a) => !a)}
                    className="group relative flex items-center gap-2 rounded-2xl border border-amber-900/40 bg-stone-900/90 px-3 py-2.5 text-sm font-medium text-white shadow-lg shadow-black/25 transition-all duration-300 hover:scale-[1.02] hover:border-amber-600/45 hover:bg-stone-800 hover:shadow-amber-950/20 active:scale-[0.98] sm:px-4"
                    aria-expanded={carritoAbierto}
                    aria-label="Abrir carrito"
                  >
                    <span className="text-lg transition-transform duration-300 group-hover:scale-110" aria-hidden>
                      🛒
                    </span>
                    <span className="hidden sm:inline">Carrito</span>
                    {cantidadItemsCarrito > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-amber-600 to-amber-800 px-1 text-[11px] font-bold text-amber-50 shadow-md ring-2 ring-stone-950 transition-transform duration-300">
                        {cantidadItemsCarrito > 99 ? '99+' : cantidadItemsCarrito}
                      </span>
                    )}
                  </button>

                  <div
                    className={`absolute right-0 top-full z-50 mt-3 w-[min(100vw-2rem,22rem)] origin-top-right overflow-hidden rounded-2xl border border-amber-900/35 bg-stone-900/95 shadow-2xl shadow-black/50 backdrop-blur-xl transition-all duration-300 ease-out sm:w-80 ${
                      carritoAbierto
                        ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                        : 'pointer-events-none invisible -translate-y-2 scale-95 opacity-0'
                    }`}
                    aria-hidden={!carritoAbierto}
                  >
                    <div className="border-b border-white/10 px-4 py-3 shadow-sm">
                      <p className="text-sm font-semibold text-white">Tu carrito</p>
                      <p className="text-xs text-zinc-500">
                        {cantidadItemsCarrito === 0
                          ? 'El carrito está vacío'
                          : `${cantidadItemsCarrito} artículo${cantidadItemsCarrito !== 1 ? 's' : ''}`}
                      </p>
                    </div>
                    <ul className="app-cart-scroll divide-y divide-white/5">
                      {carrito.length === 0 ? (
                        <li className="px-4 py-10 text-center transition-opacity duration-300">
                          <p className="text-sm font-medium text-zinc-400">El carrito está vacío</p>
                          <p className="mt-1 text-xs text-zinc-600">Explora el catálogo y pulsa Comprar.</p>
                        </li>
                      ) : (
                        carrito.map((linea) => (
                          <li
                            key={linea.productId}
                            className="app-cart-line flex items-start gap-2 px-3 py-3 transition-colors duration-200 hover:bg-white/[0.04] sm:gap-3 sm:px-4"
                          >
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/5 bg-zinc-800/90 text-base shadow-inner">
                              📦
                            </div>
                            <div className="min-w-0 flex-1 pt-0.5">
                              <p className="truncate text-sm font-medium text-white">{linea.nombre}</p>
                              <p className="text-xs text-zinc-500">
                                {linea.cantidad} × {formatPrecio(linea.precioUnitario)}
                              </p>
                            </div>
                            <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center">
                              <p className="text-sm font-semibold text-emerald-400 tabular-nums">
                                {formatPrecio(linea.precioUnitario * linea.cantidad)}
                              </p>
                              <button
                                type="button"
                                onClick={() => eliminarLineaCarrito(linea.productId)}
                                className="rounded-lg border border-red-500/30 bg-red-500/10 px-2 py-1 text-xs font-medium text-red-300 shadow-sm transition-all duration-200 hover:scale-105 hover:border-red-400/50 hover:bg-red-500/25 hover:text-red-100 active:scale-95"
                                aria-label={`Quitar ${linea.nombre} del carrito`}
                              >
                                <span className="inline sm:hidden" aria-hidden>
                                  ✕
                                </span>
                                <span className="hidden sm:inline">Quitar</span>
                              </button>
                            </div>
                          </li>
                        ))
                      )}
                    </ul>
                    <div className="border-t border-white/10 bg-zinc-950/80 px-4 py-3 shadow-[0_-8px_24px_-8px_rgba(0,0,0,0.35)]">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-zinc-400">Total acumulado</span>
                        <span className="text-lg font-bold tabular-nums text-white transition-all duration-300">
                          {formatPrecio(totalCarrito)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={iniciarCheckoutCarritoCompleto}
                        disabled={carrito.length === 0}
                        className={`mt-3 w-full rounded-xl bg-gradient-to-r from-amber-800 to-stone-800 py-2.5 text-sm font-semibold text-amber-50 shadow-lg shadow-amber-950/30 transition-all duration-300 hover:brightness-110 active:scale-[0.99] ${carrito.length === 0 ? 'cursor-not-allowed opacity-50' : 'hover:scale-[1.01]'}`}
                      >
                        Pagar pedido simulado
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mx-auto grid max-w-7xl gap-3 border-t border-amber-950/35 px-4 py-3 sm:px-6 md:hidden">
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-stone-500" aria-hidden>
                  ⌕
                </span>
                <input
                  type="search"
                  value={filtroBusqueda}
                  onChange={(e) => setFiltroBusqueda(e.target.value)}
                  placeholder="Buscar mochila en vivo…"
                  className="w-full rounded-2xl border border-amber-900/35 bg-stone-900/90 py-2.5 pl-10 pr-4 text-sm text-white outline-none focus:border-amber-600/50 focus:ring-2 focus:ring-amber-700/25"
                />
              </div>
              <nav className="flex flex-wrap gap-2" aria-label="Sección principal">
                <button
                  type="button"
                  onClick={() => setPestanaTienda('tienda')}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    pestanaTienda === 'tienda' ?
                      'border-amber-500/55 bg-amber-950/50 text-amber-100'
                    : 'border-amber-900/40 bg-stone-900/70 text-stone-400 hover:border-amber-700/35'
                  }`}
                >
                  Tienda
                </button>
                <button
                  type="button"
                  onClick={() => setPestanaTienda('pedidos')}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    pestanaTienda === 'pedidos' ?
                      'border-amber-500/55 bg-amber-950/50 text-amber-100'
                    : 'border-amber-900/40 bg-stone-900/70 text-stone-400 hover:border-amber-700/35'
                  }`}
                >
                  Mis pedidos{pedidos.length ? ` (${pedidos.length})` : ''}
                </button>
                {checkoutContext && (
                  <button
                    type="button"
                    onClick={() => setPestanaTienda('checkout')}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                      pestanaTienda === 'checkout' ?
                        'border-emerald-500/45 bg-emerald-950/40 text-emerald-200'
                      : 'border-emerald-900/35 bg-stone-900/70 text-emerald-500/85 hover:bg-emerald-950/25'
                    }`}
                  >
                    Checkout
                  </button>
                )}
              </nav>
            </div>

            <div className="mx-auto hidden max-w-7xl border-t border-amber-950/35 px-6 md:block">
              <nav className="flex gap-2 py-2.5" aria-label="Sección principal escritorio">
                <button
                  type="button"
                  onClick={() => setPestanaTienda('tienda')}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    pestanaTienda === 'tienda' ?
                      'border-amber-500/55 bg-amber-950/50 text-amber-100 shadow-inner'
                    : 'border-transparent text-stone-500 hover:bg-stone-900/80 hover:text-stone-200'
                  }`}
                >
                  Tienda
                </button>
                <button
                  type="button"
                  onClick={() => setPestanaTienda('pedidos')}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    pestanaTienda === 'pedidos' ?
                      'border-amber-500/55 bg-amber-950/50 text-amber-100 shadow-inner'
                    : 'border-transparent text-stone-500 hover:bg-stone-900/80 hover:text-stone-200'
                  }`}
                >
                  Mis pedidos{pedidos.length ? ` · ${pedidos.length}` : ''}
                </button>
                {checkoutContext && (
                  <button
                    type="button"
                    onClick={() => setPestanaTienda('checkout')}
                    className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                      pestanaTienda === 'checkout' ?
                        'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
                      : 'border-transparent text-emerald-600/85 hover:bg-emerald-950/25'
                    }`}
                  >
                    Checkout
                  </button>
                )}
              </nav>
            </div>
          </header>

          <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6">
            {pestanaTienda === 'checkout' && checkoutContext && (
              <section className="app-view-enter mx-auto mb-10 max-w-2xl rounded-3xl border border-amber-900/35 bg-stone-900/70 p-6 shadow-xl shadow-black/35 backdrop-blur-xl sm:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-white">Checkout simulado</h2>
                    <p className="mt-1 text-xs text-stone-500">
                      Sin pasarela real · confirma datos para registrar el pedido en{' '}
                      <strong className="text-stone-300">Mis pedidos</strong>.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setPestanaTienda('tienda')}
                      className="rounded-xl border border-stone-700 px-3 py-1.5 text-xs font-medium text-stone-400 transition hover:bg-stone-800 hover:text-white"
                    >
                      Seguir en tienda
                    </button>
                    <button
                      type="button"
                      onClick={cerrarCheckoutYVolver}
                      className="rounded-xl border border-red-900/40 px-3 py-1.5 text-xs font-medium text-red-300/95 transition hover:bg-red-950/40"
                    >
                      Cancelar pedido simulado
                    </button>
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl border border-white/5 bg-black/25 p-4">
                  <h3 className="text-sm font-semibold text-amber-200">Resumen</h3>
                  <ul className="divide-y divide-white/5">
                    {checkoutContext.lineas.map((ln) => (
                      <li key={`${ln.productId}-${ln.nombre}`} className="flex flex-wrap justify-between gap-2 py-2 text-sm">
                        <span className="font-medium text-white">
                          {ln.nombre}{' '}
                          <span className="font-normal text-stone-500">× {ln.cantidad}</span>
                        </span>
                        <span className="font-semibold text-emerald-400 tabular-nums">
                          {formatPrecio(Number(ln.precioUnitario) * Number(ln.cantidad))}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between border-t border-white/10 pt-3 text-base font-bold text-white">
                    <span>Total</span>
                    <span className="text-emerald-400 tabular-nums">
                      {formatPrecio(checkoutContext.lineas.reduce((a, ln) => a + ln.precioUnitario * ln.cantidad, 0))}
                    </span>
                  </div>
                </div>

                <fieldset className="mt-8 space-y-2">
                  <legend className="mb-3 text-sm font-semibold text-amber-50">Método de pago (demo)</legend>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                      ['tarjeta', 'Tarjeta'],
                      ['pse', 'PSE'],
                      ['nequi', 'Nequi'],
                      ['daviplata', 'Daviplata'],
                    ].map(([val, lbl]) => (
                      <label
                        key={val}
                        className={`flex cursor-pointer flex-col rounded-2xl border px-3 py-3 text-center text-xs font-semibold transition hover:border-amber-600/40 ${
                          checkoutPago === val ?
                            'border-amber-500/55 bg-amber-950/40 text-amber-100'
                          : 'border-white/10 bg-stone-950/50 text-stone-400'
                        }`}
                      >
                        <input
                          type="radio"
                          name="pago-checkout"
                          className="sr-only"
                          checked={checkoutPago === val}
                          onChange={() => setCheckoutPago(val)}
                        />
                        {lbl}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-8 grid gap-4">
                  <div>
                    <label htmlFor="checkout-dir" className="mb-1 block text-xs font-medium text-stone-400">
                      Dirección general
                    </label>
                    <input
                      id="checkout-dir"
                      value={checkoutDireccion}
                      onChange={(e) => setCheckoutDireccion(e.target.value)}
                      placeholder="Ej. Avenida Libertadores con calle 25"
                      className="w-full rounded-xl border border-stone-700/80 bg-stone-950/80 px-4 py-2.5 text-sm text-white outline-none focus:border-amber-600/55 focus:ring-2 focus:ring-amber-700/25"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-ciudad" className="mb-1 block text-xs font-medium text-stone-400">
                      Ciudad o región (amplia)
                    </label>
                    <input
                      id="checkout-ciudad"
                      value={checkoutCiudad}
                      onChange={(e) => setCheckoutCiudad(e.target.value)}
                      placeholder={
                        ubicacionComprador || ubicacionClienteChat ? `${ubicacionComprador ?? ubicacionClienteChat}` : 'Ej. Medellín · Barranquilla'
                      }
                      className="w-full rounded-xl border border-stone-700/80 bg-stone-950/80 px-4 py-2.5 text-sm text-white outline-none focus:border-amber-600/55 focus:ring-2 focus:ring-amber-700/25"
                    />
                    <p className="mt-1 text-[11px] text-stone-600">
                      Se normaliza (medellín = Medellín) y actualiza las coordenadas simuladas de la demo si es nueva.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={finalizarCheckoutSimulado}
                    className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/40 transition hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <span aria-hidden>✓</span>
                    Finalizar compra
                  </button>
                </div>
              </section>
            )}

            {pestanaTienda === 'pedidos' && (
              <section className="app-view-enter mb-12">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-amber-50">Mis pedidos</h2>
                  <p className="mt-1 text-sm text-stone-500">
                    Historial ficticio · estados locales · sin backend.
                  </p>
                  {ubicacionComprador && (
                    <p className="mt-2 rounded-xl border border-amber-900/35 bg-stone-900/50 px-3 py-2 text-xs text-amber-200/85">
                      Ubicación de tu cuenta comprador:&nbsp;<strong>{ubicacionComprador}</strong>
                    </p>
                  )}
                </div>

                {!pedidos.length ? (
                  <div className="rounded-3xl border border-amber-900/30 bg-stone-900/50 px-6 py-14 text-center text-sm text-stone-500">
                    Aún no hay pedidos.&nbsp;
                    <button
                      type="button"
                      onClick={() => setPestanaTienda('tienda')}
                      className="font-semibold text-amber-400 underline-offset-4 hover:underline"
                    >
                      Volver al catálogo
                    </button>
                  </div>
                ) : (
                  <ul className="grid gap-6">
                    {pedidos.map((ord) => (
                      <li
                        key={ord.id}
                        className="rounded-3xl border border-amber-900/30 bg-gradient-to-br from-stone-900/90 to-stone-950 p-6 shadow-xl shadow-black/30 transition hover:border-amber-700/40"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/5 pb-4">
                          <div>
                            <p className="text-xs uppercase tracking-wide text-zinc-500">Pedido</p>
                            <p className="font-mono text-lg font-semibold text-white">{ord.id}</p>
                          </div>
                          <div className="text-right">
                            <span className="inline-flex rounded-full border border-amber-500/25 bg-amber-950/30 px-3 py-1 text-xs font-medium text-amber-200">
                              {ord.estadoPedido}
                            </span>
                            <p className="mt-2 text-[11px] text-zinc-500">{ord.fechaSimulada}</p>
                          </div>
                        </div>
                        <div className="mt-4 space-y-3">
                          {ord.lineas.map((l) => (
                            <div key={`${ord.id}-${l.productId}-${l.nombre}`} className="flex justify-between gap-3 text-sm">
                              <span className="font-medium text-stone-200">
                                {l.nombre}&nbsp;<span className="text-zinc-500">× {l.cantidad}</span>
                              </span>
                              <span className="shrink-0 font-semibold text-emerald-400 tabular-nums">{formatPrecio(l.totalLinea)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 rounded-2xl border border-white/5 bg-black/25 p-4 text-sm leading-relaxed text-zinc-300">
                          <p>
                            <span className="text-zinc-500">Entrega a:</span> {ord.ciudadEntrega}&nbsp;
                            <span className="block text-[11px] text-zinc-500">{ord.direccionGeneral}</span>
                          </p>
                          <p className="mt-2 text-xs">
                            <span className="text-zinc-500">Pago (sim.):</span> <strong>{ord.metodoPago}</strong>
                          </p>
                          <p className="mt-2 text-xs font-medium text-amber-300/95">Ventana ETA: {ord.entregaVentana}</p>
                          <p className="mt-1 text-xs text-zinc-400">{ord.tiempoRestanteTexto}</p>
                        </div>
                        <div className="mt-4 flex justify-end text-base font-bold text-white tabular-nums">
                          Total: <span className="ml-2 text-emerald-400">{formatPrecio(ord.total)}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {pestanaTienda === 'tienda' && (
            <>
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-amber-50 sm:text-3xl">
                  Mochilas indígenas de Colombia
                </h1>
                <p className="mt-1 text-sm text-stone-400">
                  Solo Kogui · Arhuaca · Wiwa · Kankuama · envío estimado desde ciudad del vendedor (demo sin backend)
                </p>
              </div>
              {tipoUsuario === 'vendedor' && (
                <span className="inline-flex w-fit items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  Modo vendedor · tu producto ya está publicado
                </span>
              )}
            </div>

            <section className="app-filter-panel mb-10 rounded-3xl border border-amber-900/35 bg-stone-900/55 p-4 shadow-xl shadow-black/35 backdrop-blur-xl transition-all duration-300 sm:p-6">
              <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-amber-50">Filtros del catálogo</h2>
                  <p className="text-xs text-stone-500">
                    Mostrando{' '}
                    <span className="font-semibold text-amber-400/90">{productosFiltrados.length}</span> de{' '}
                    <span className="text-stone-400">{productos.length}</span> mochilas
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFiltroBusqueda('')
                    setFiltroCatalogo('todas')
                    setPrecioMin('')
                    setPrecioMax('')
                    setSoloVendedor(false)
                  }}
                  className="rounded-xl border border-amber-900/40 px-4 py-2 text-xs font-medium text-stone-300 transition hover:border-amber-600/45 hover:bg-amber-950/25"
                >
                  Limpiar filtros
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 xl:items-end">
                <div className="xl:col-span-4">
                  <label htmlFor="filtro-busqueda" className="mb-1 block text-xs font-medium text-stone-500">
                    Buscar por nombre o texto
                  </label>
                  <input
                    id="filtro-busqueda"
                    type="search"
                    value={filtroBusqueda}
                    onChange={(e) => setFiltroBusqueda(e.target.value)}
                    placeholder="Ej. Wiwa Ribete · Santa Marta · Arhuaca…"
                    className="w-full rounded-xl border border-stone-700/80 bg-stone-950/80 px-4 py-2.5 text-sm text-white outline-none ring-amber-600/20 placeholder:text-stone-600 focus:border-amber-700/60 focus:ring-2"
                  />
                </div>
                <div className="xl:col-span-3">
                  <label htmlFor="filtro-catalogo" className="mb-1 block text-xs font-medium text-stone-500">
                    Comunidad / pueblo
                  </label>
                  <select
                    id="filtro-catalogo"
                    value={filtroCatalogo}
                    onChange={(e) => setFiltroCatalogo(e.target.value)}
                    className="w-full rounded-xl border border-stone-700/80 bg-stone-950/80 px-4 py-2.5 text-sm text-white outline-none focus:border-amber-700/60 focus:ring-2 focus:ring-amber-700/25"
                  >
                    {FILTROS_CATALOGO.map((f) => (
                      <option key={f.value} value={f.value}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3 md:col-span-2 xl:col-span-3">
                  <div>
                    <label htmlFor="precio-min" className="mb-1 block text-xs font-medium text-stone-500">
                      Precio min (COP)
                    </label>
                    <input
                      id="precio-min"
                      type="number"
                      min={0}
                      step={1000}
                      value={precioMin}
                      onChange={(e) => setPrecioMin(e.target.value)}
                      placeholder="0"
                      className="w-full rounded-xl border border-stone-700/80 bg-stone-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-700/60 focus:ring-2 focus:ring-amber-700/25"
                    />
                  </div>
                  <div>
                    <label htmlFor="precio-max" className="mb-1 block text-xs font-medium text-stone-500">
                      Precio max (COP)
                    </label>
                    <input
                      id="precio-max"
                      type="number"
                      min={0}
                      step={1000}
                      value={precioMax}
                      onChange={(e) => setPrecioMax(e.target.value)}
                      placeholder="∞"
                      className="w-full rounded-xl border border-stone-700/80 bg-stone-950/80 px-3 py-2.5 text-sm text-white outline-none focus:border-amber-700/60 focus:ring-2 focus:ring-amber-700/25"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-3 rounded-2xl border border-amber-950/30 bg-stone-950/40 p-3 md:col-span-2 xl:col-span-2">
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-300">
                    <input
                      type="checkbox"
                      checked={soloVendedor}
                      onChange={(e) => setSoloVendedor(e.target.checked)}
                      className="rounded border-stone-600 bg-stone-900 text-amber-600 focus:ring-amber-600"
                    />
                    Solo publicaciones de vendedores
                  </label>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {productosFiltrados.map((p) => (
                <article
                  key={p.id}
                  id={`marketplace-product-${p.id}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-amber-900/25 bg-gradient-to-b from-stone-900/90 to-stone-950/95 shadow-lg shadow-black/25 ring-1 ring-amber-950/20 transition duration-300 hover:-translate-y-1 hover:border-amber-700/40 hover:shadow-xl hover:shadow-amber-950/20"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => abrirModalProductoPorId(p.id)}
                    onKeyDown={(ev) => {
                      if (ev.key === 'Enter' || ev.key === ' ') {
                        ev.preventDefault()
                        abrirModalProductoPorId(p.id)
                      }
                    }}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-amber-950/50 via-stone-900 to-stone-950 text-left outline-none ring-amber-700/35 transition hover:brightness-105 focus-visible:ring-2"
                    aria-label={`Ver detalle de ${p.nombre}`}
                  >
                    {p.imagen ? (
                      <img
                        src={p.imagen}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(180,83,9,0.15),transparent_55%)]" />
                        <div className="relative flex h-full items-center justify-center bg-[linear-gradient(145deg,rgba(41,37,36,0.92),rgba(28,25,23,0.96))] text-5xl opacity-90 transition duration-300 group-hover:scale-105">
                          🧶
                        </div>
                      </>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap gap-1.5 p-2.5">
                      {p.etiquetaArtesanal && (
                        <span className="rounded-full bg-amber-800/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-50 shadow ring-1 ring-amber-600/40">
                          {p.etiquetaArtesanal}
                        </span>
                      )}
                      {p.categoria && (
                        <span className="rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-stone-200 ring-1 ring-amber-900/40 backdrop-blur-sm">
                          {p.categoria}
                        </span>
                      )}
                      {p.esPublicacionPropia && (
                        <span className="rounded-full bg-emerald-800/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-50 shadow ring-1 ring-emerald-600/30">
                          Tu publicación
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <button
                      type="button"
                      onClick={() => abrirModalProductoPorId(p.id)}
                      className="block w-full rounded-lg text-left outline-none ring-amber-700/35 transition hover:text-amber-200 focus-visible:ring-2"
                    >
                      <h2 className="line-clamp-2 text-base font-semibold text-amber-50">{p.nombre}</h2>
                    </button>
                    {p.infoCultural && (
                      <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-amber-200/80">
                        {p.infoCultural}
                      </p>
                    )}
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-stone-400">
                      {p.descripcion}
                    </p>
                    {(p.etiquetas?.length ?? 0) > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {p.etiquetas.slice(0, 4).map((tag) => (
                          <span
                            key={`${p.id}-${tag}`}
                            className="rounded-md border border-amber-900/35 bg-amber-950/40 px-1.5 py-0.5 text-[10px] font-medium text-amber-200/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="mt-3 text-[11px] leading-snug text-stone-500">
                      <span className="text-stone-400">📍</span>{' '}
                      {p.ciudadVendedor ?? 'Sin ciudad'}, {p.departamento ?? 'Colombia'} · stock demo:{' '}
                      {Math.max(0, Math.floor(Number(p.stock) || 0))} u. · envío referencia desde anunciante:{' '}
                      <span className="text-stone-400">
                        {p.tiempoEnvioBaseDias ?? 2}–{(p.tiempoEnvioBaseDias ?? 2) + 2} días hábiles (sim.)
                      </span>
                    </p>
                    <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-amber-950/25 pt-3">
                      <div>
                        {tipoUsuario === 'vendedor' && p.esPublicacionPropia && editandoPrecioId === p.id ? (
                          <div className="flex flex-col gap-1.5">
                            <input
                              type="number"
                              min={0}
                              step={1000}
                              value={draftPrecio}
                              onChange={(e) => setDraftPrecio(e.target.value)}
                              className="w-36 rounded-lg border border-amber-800/50 bg-stone-950 px-2 py-1 text-sm text-white outline-none focus:ring-2 focus:ring-amber-700/40"
                              aria-label="Nuevo precio"
                            />
                            <div className="flex gap-1">
                              <button
                                type="button"
                                onClick={() => guardarPrecioVendedor(p.id)}
                                className="rounded-lg bg-amber-800 px-2 py-1 text-[11px] font-semibold text-amber-50 transition hover:bg-amber-700"
                              >
                                Guardar
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditandoPrecioId(null)}
                                className="rounded-lg border border-stone-600 px-2 py-1 text-[11px] text-stone-400 transition hover:bg-stone-800"
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-xl font-bold text-amber-400/95 tabular-nums">{formatPrecio(p.precio)}</p>
                        )}
                      </div>
                      <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:items-end">
                        {tipoUsuario === 'vendedor' && p.esPublicacionPropia && editandoPrecioId !== p.id && (
                          <button
                            type="button"
                            onClick={() => iniciarEdicionPrecio(p)}
                            className="text-[11px] font-medium text-amber-300/90 underline-offset-2 transition hover:text-amber-200 hover:underline sm:text-right"
                          >
                            Editar precio
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => abrirModalProductoPorId(p.id)}
                          className="rounded-xl border border-amber-800/55 bg-transparent px-3 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-950/35"
                        >
                          Ver detalle
                        </button>
                        <button
                          type="button"
                          onClick={() => agregarAlCarrito(p)}
                          className="rounded-xl border border-amber-900/55 bg-stone-900 px-4 py-2 text-sm font-semibold text-stone-200 shadow-md transition hover:scale-[1.02] hover:border-amber-700/55 active:scale-[0.98]"
                        >
                          Agregar al carrito
                        </button>
                        <button
                          type="button"
                          onClick={() => iniciarCheckoutUnProducto(p)}
                          className="rounded-xl bg-gradient-to-r from-amber-700 to-amber-900 px-4 py-2 text-sm font-semibold text-amber-50 shadow-md shadow-amber-950/35 transition hover:scale-[1.03] hover:shadow-lg hover:shadow-amber-900/25 active:scale-[0.98]"
                        >
                          Comprar
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {productosFiltrados.length === 0 && (
              <p className="mt-10 rounded-2xl border border-amber-900/30 bg-stone-900/60 px-6 py-10 text-center text-sm text-stone-400">
                No hay mochilas con estos filtros.{' '}
                <button
                  type="button"
                  className="font-semibold text-amber-400 underline-offset-2 hover:underline"
                  onClick={() => {
                    setFiltroBusqueda('')
                    setFiltroCatalogo('todas')
                    setPrecioMin('')
                    setPrecioMax('')
                    setSoloVendedor(false)
                  }}
                >
                  Limpiar filtros
                </button>
              </p>
            )}
            </>
            )}
          </main>

          {productoModalSeleccionado ? (
            <div
              className="fixed inset-0 z-[70] flex items-end justify-center overflow-y-auto bg-black/70 px-4 py-8 backdrop-blur-sm sm:items-center"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-producto-titulo"
            >
              <button
                type="button"
                className="absolute inset-0"
                aria-label="Cerrar detalle de producto"
                onClick={() => setProductoModalId(null)}
              />
              <div className="app-view-enter relative z-10 w-full max-w-3xl overflow-hidden rounded-[1.65rem] border border-amber-800/40 bg-gradient-to-br from-stone-900 via-stone-950 to-black shadow-[0_24px_100px_-20px_rgba(0,0,0,.75)] ring-1 ring-white/5">
                <button
                  type="button"
                  onClick={() => setProductoModalId(null)}
                  className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-xl text-white transition hover:bg-black/65"
                  aria-label="Cerrar"
                >
                  ✕
                </button>
                <div className="grid max-h-[min(92vh,900px)] grid-cols-1 md:grid-cols-12 md:divide-x md:divide-amber-900/25">
                  <div className="relative bg-black/35 md:col-span-5">
                    {productoModalSeleccionado.imagen ? (
                      <img
                        src={productoModalSeleccionado.imagen}
                        alt=""
                        className="max-h-[min(46vh,360px)] w-full object-cover md:max-h-[min(88vh,640px)] md:min-h-[320px]"
                      />
                    ) : (
                      <div className="flex min-h-[220px] items-center justify-center text-8xl opacity-95 md:min-h-full">
                        🧶
                      </div>
                    )}
                  </div>
                  <div className="app-cart-scroll flex max-h-[min(92vh,900px)] flex-col gap-4 overflow-y-auto p-6 md:col-span-7">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-600/95">
                        {productoModalSeleccionado.etiquetaCultural ?? productoModalSeleccionado.etiquetaArtesanal ?? 'Origen'}
                      </p>
                      <h2 id="modal-producto-titulo" className="mt-2 text-2xl font-bold text-white">
                        {productoModalSeleccionado.nombre}
                      </h2>
                      <p className="mt-3 text-xl font-semibold tabular-nums text-emerald-400">
                        {formatPrecio(productoModalSeleccionado.precio)}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-stone-300">{productoModalSeleccionado.descripcion}</p>
                    <dl className="grid gap-2 rounded-2xl border border-white/10 bg-black/30 p-4 text-sm">
                      <div className="flex justify-between gap-3">
                        <dt className="text-stone-500">Origen cultural</dt>
                        <dd className="text-right font-medium text-stone-100">{productoModalSeleccionado.origen ?? '—'}</dd>
                      </div>
                      <div className="flex justify-between gap-3 border-t border-white/5 pt-2">
                        <dt className="text-stone-500">Ubicación vendedor</dt>
                        <dd className="text-right font-medium text-stone-100">
                          {productoModalSeleccionado.ciudadVendedor ?? '—'},{' '}
                          {productoModalSeleccionado.departamento ?? 'CO'}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-t border-white/5 pt-2">
                        <dt className="text-stone-500">Stock (demo)</dt>
                        <dd className="text-right font-medium text-stone-100">
                          {Math.max(0, Math.floor(Number(productoModalSeleccionado.stock) || 0))} u.
                        </dd>
                      </div>
                      <div className="border-t border-white/5 pt-2">
                        <dt className="text-stone-500">Tiempo estimado de envío (sim.)</dt>
                        <dd className="mt-1 font-medium text-amber-200/95">
                          {entregaEtaModalProducto ?
                            `${entregaEtaModalProducto.diasMin}–${entregaEtaModalProducto.diasMax} días hábiles`
                          : `${productoModalSeleccionado.tiempoEnvioBaseDias ?? 2}–${(productoModalSeleccionado.tiempoEnvioBaseDias ?? 2) + 2} días hábiles`}
                          {' · '}
                          {ciudadClienteParaEstimulos ?
                            <span className="font-normal text-stone-400">hacia {ciudadClienteParaEstimulos}</span>
                          : (
                            <span className="text-stone-500">
                              (registra ciudad en tu cuenta o en el chat para afinar)
                            </span>
                          )}
                          {entregaEtaModalProducto?.km != null && (
                            <span className="mt-1 block text-xs font-normal text-stone-400">
                              Distancia ficticia&nbsp;≈ <strong>{entregaEtaModalProducto.km} km</strong>
                            </span>
                          )}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => {
                          agregarAlCarrito(productoModalSeleccionado)
                          setProductoModalId(null)
                        }}
                        className="flex-1 rounded-2xl border border-amber-800/55 py-3.5 text-center text-sm font-semibold text-amber-100 transition hover:bg-amber-950/45"
                      >
                        Agregar al carrito
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          iniciarCheckoutUnProducto(productoModalSeleccionado)
                        }}
                        className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-600 to-orange-900 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-black/35 transition hover:brightness-110 active:scale-[0.98]"
                      >
                        Comprar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          <div className="pointer-events-none fixed bottom-0 right-0 z-[60] flex flex-col items-end gap-3 p-4 sm:p-6">
            <div
              className={`pointer-events-auto flex max-h-[min(580px,72vh)] w-[min(100vw-2rem,22rem)] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-amber-800/35 bg-gradient-to-b from-stone-950 via-stone-950 to-stone-900 shadow-[0_25px_80px_-12px_rgba(120,53,15,0.45)] transition-all duration-300 ease-out sm:w-[26rem] ${
                chatAbierto
                  ? 'app-chat-panel-open translate-y-0 scale-100 opacity-100'
                  : 'pointer-events-none invisible translate-y-6 scale-95 opacity-0'
              }`}
              aria-hidden={!chatAbierto}
            >
              <div className="flex items-center justify-between gap-2 border-b border-amber-900/30 bg-gradient-to-r from-amber-950/90 to-stone-900/90 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold uppercase tracking-[0.15em] text-amber-400/90">
                    IA · Asistente
                  </p>
                  <p className="truncate text-sm font-bold text-amber-50">TejIA Assistant</p>
                </div>
                <button
                  type="button"
                  onClick={() => setChatAbierto(false)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                  aria-label="Cerrar chat"
                >
                  ✕
                </button>
              </div>
              <div
                ref={chatScrollRef}
                className="app-cart-scroll flex max-h-[min(420px,52vh)] flex-col gap-3 overflow-y-auto px-3 py-4"
              >
                {mensajesChat.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex w-full flex-col gap-0.5 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`app-chat-msg-enter max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-lg transition-all duration-300 sm:max-w-[85%] ${
                          msg.role === 'user'
                            ? 'rounded-br-md border border-amber-700/35 bg-gradient-to-br from-amber-800/95 to-stone-900/95 text-amber-50'
                            : 'rounded-bl-md border border-amber-900/30 bg-stone-900/95 text-stone-100'
                        }`}
                      >
                      {msg.role === 'user' && <p>{msg.texto}</p>}
                      {msg.role === 'bot' && (
                        <div className="space-y-2">
                          {msg.texto ? (
                            <p className="whitespace-pre-line text-zinc-100">
                              <BubbleTypewriter
                                texto={msg.texto}
                                activar={Boolean(msg.typingEffect)}
                                renderConDestacados={renderConDestacados}
                                alCompletar={() => finalizarEfectoEscritura(msg.id)}
                              />
                            </p>
                          ) : null}
                          {msg.tipo === 'producto' && msg.productoDestacado && (
                            <div className="space-y-3 rounded-xl border border-emerald-500/20 bg-black/30 p-3">
                              <div>
                                <p className="font-semibold text-white">{msg.productoDestacado.nombre}</p>
                                <p className="mt-1 line-clamp-3 text-xs text-zinc-400">
                                  {msg.productoDestacado.descripcion}
                                </p>
                                <p className="mt-1 text-[11px] text-zinc-500">
                                  {msg.productoDestacado.ciudadVendedor ?? 'Ciudad'}{' '}
                                  {msg.productoDestacado.departamento ? `· ${msg.productoDestacado.departamento}` : ''}{' '}
                                  ·{' '}
                                  {Number(msg.productoDestacado.stock) > 0
                                    ? `${msg.productoDestacado.stock} u. demo`
                                    : 'sin stock demo'}
                                </p>
                                <p className="mt-2 text-lg font-bold text-emerald-400">
                                  {formatPrecio(msg.productoDestacado.precio)}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => irAProductoDesdeChat(msg.productoDestacado.id)}
                                className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 py-2 text-xs font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
                              >
                                Ver producto
                              </button>
                              {msg.similares && msg.similares.length > 0 && (
                                <div className="border-t border-white/10 pt-3">
                                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                                    Similares que podrían interesarte
                                  </p>
                                  <ul className="space-y-2">
                                    {msg.similares.map((sp) => (
                                      <li
                                        key={sp.id}
                                        className="flex items-start justify-between gap-2 rounded-lg border border-white/5 bg-zinc-950/80 px-2 py-2"
                                      >
                                        <div className="min-w-0">
                                          <p className="truncate text-xs font-medium text-white">{sp.nombre}</p>
                                          <p className="text-[11px] text-emerald-400/90">{formatPrecio(sp.precio)}</p>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => irAProductoDesdeChat(sp.id)}
                                          className="shrink-0 rounded-lg border border-amber-700/40 px-2 py-1 text-[11px] font-medium text-amber-200 transition hover:bg-amber-900/30"
                                        >
                                          Ver
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}
                          {msg.tipo === 'recomendaciones' && msg.recomendaciones && (
                            <div className="space-y-2">
                              {msg.recomendaciones.map((rp) => (
                                <div
                                  key={rp.id}
                                  className="rounded-xl border border-amber-900/25 bg-black/25 p-3 transition hover:border-amber-700/40"
                                >
                                  <p className="font-medium text-white">{rp.nombre}</p>
                                  <p className="mt-1 line-clamp-2 text-xs text-zinc-400">{rp.descripcion}</p>
                                  <p className="mt-1 text-[10px] text-zinc-500">
                                    📍 {rp.ciudadVendedor ?? '—'} ·{' '}
                                    {Number(rp.stock) > 0 ? `${rp.stock} u.` : 'sin u. demo'}
                                  </p>
                                  <div className="mt-2 flex items-center justify-between gap-2">
                                    <span className="text-sm font-bold text-emerald-400">{formatPrecio(rp.precio)}</span>
                                    <button
                                      type="button"
                                      onClick={() => irAProductoDesdeChat(rp.id)}
                                      className="rounded-lg bg-amber-800/90 px-3 py-1 text-[11px] font-semibold text-amber-50 transition hover:bg-amber-700"
                                    >
                                      Ver producto
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                      </div>
                    </div>
                    {msg.ts != null ? (
                      <div
                        className={`flex w-full px-1 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <span className="text-[10px] tabular-nums text-zinc-600">
                          {formatoHoraChat(msg.ts)}
                        </span>
                      </div>
                    ) : null}
                  </div>
                ))}
                {chatIATyping && (
                  <div className="flex w-full flex-col gap-1">
                    <div className="flex justify-start">
                      <div className="flex items-center gap-3 rounded-2xl border border-amber-900/35 bg-zinc-900/95 px-3.5 py-2 shadow-inner">
                        <span className="sr-only">IA escribiendo</span>
                        <span className="flex items-center gap-1" aria-hidden>
                          <span className="app-chat-typing-dot" />
                          <span className="app-chat-typing-dot" />
                          <span className="app-chat-typing-dot" />
                        </span>
                        <span className="text-xs text-zinc-400">IA escribiendo…</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <form
                onSubmit={enviarMensajeChat}
                className="border-t border-white/10 bg-zinc-950/90 p-3"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputChat}
                    onChange={(e) => setInputChat(e.target.value)}
                    disabled={chatIATyping}
                    placeholder="Escribe tu mensaje…"
                    className="min-w-0 flex-1 rounded-xl border border-amber-900/35 bg-stone-900/90 px-3 py-2.5 text-sm text-white outline-none ring-amber-700/25 placeholder:text-stone-500 focus:border-amber-700/50 focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50"
                    aria-label="Mensaje para el asistente"
                  />
                  <button
                    type="submit"
                    disabled={chatIATyping}
                    className="rounded-xl bg-gradient-to-r from-amber-800 to-stone-800 px-4 py-2 text-sm font-semibold text-amber-50 shadow-lg transition hover:scale-[1.03] hover:shadow-amber-950/30 active:scale-95 disabled:cursor-not-allowed disabled:opacity-55"
                  >
                    Enviar
                  </button>
                </div>
                <p className="mt-2 text-center text-[10px] text-zinc-600">
                  IA simulada · sin APIs externas
                </p>
              </form>
            </div>

            <button
              type="button"
              onClick={() => setChatAbierto((v) => !v)}
              className={`app-chat-fab pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-700 via-amber-900 to-stone-900 text-2xl text-amber-50 shadow-xl shadow-amber-950/50 ring-2 ring-amber-800/40 transition hover:scale-110 hover:shadow-2xl hover:ring-amber-600/50 active:scale-95 sm:h-16 sm:w-16`}
              aria-expanded={chatAbierto}
              aria-label={chatAbierto ? 'Cerrar asistente' : 'Abrir asistente'}
              title="TejIA Assistant"
            >
              <span className="relative drop-shadow-lg">{chatAbierto ? '✕' : '💬'}</span>
            </button>
          </div>

          {toastCarrito && (
            <div
              className={`fixed bottom-6 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded-2xl border border-emerald-500/30 bg-zinc-900/95 px-5 py-3 text-sm font-medium text-emerald-300 shadow-2xl shadow-black/40 backdrop-blur-xl ${toastSaliente ? 'app-toast-hiding' : 'app-toast-visible'}`}
              role="status"
            >
              {toastCarrito}
            </div>
          )}
        </div>
      )}

      {vista !== 'marketplace' && (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-stone-950 via-amber-950/25 to-stone-950 px-4 py-10">
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(180, 83, 9, 0.22), transparent), radial-gradient(ellipse 60% 40% at 100% 100%, rgba(87, 83, 78, 0.2), transparent)',
            }}
          />

          <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-lg items-center justify-center">
            <div className="w-full rounded-3xl border border-white/10 bg-white/90 p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 dark:border-white/5 dark:bg-zinc-900/85 sm:p-10">
              {vista === 'eleccion' && (
                <div key="eleccion" className="app-view-enter space-y-8 text-center">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 dark:text-amber-500">
                      TejIA
                    </p>
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
                      ¿Cómo deseas ingresar?
                    </h1>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      Marketplace de mochilas indígenas — elige tu perfil.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                    <button
                      type="button"
                      onClick={() => abrirFormulario('comprador')}
                      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 px-6 py-5 text-lg font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-cyan-500/35 active:scale-[0.98]"
                    >
                      <span className="relative z-10">Comprador</span>
                      <span className="absolute inset-0 bg-white/0 transition duration-300 group-hover:bg-white/10" />
                    </button>
                    <button
                      type="button"
                      onClick={() => abrirFormulario('vendedor')}
                      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 px-6 py-5 text-lg font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-violet-500/35 active:scale-[0.98]"
                    >
                      <span className="relative z-10">Vendedor</span>
                      <span className="absolute inset-0 bg-white/0 transition duration-300 group-hover:bg-white/10" />
                    </button>
                  </div>
                </div>
              )}

              {vista === 'formulario' && tipoUsuario && (
                <div key={`form-${tipoUsuario}`} className="app-view-enter space-y-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
                        {tipoUsuario === 'comprador' ? 'Comprador' : 'Vendedor'}
                      </p>
                      <h2 className="mt-1 text-xl font-bold text-zinc-900 dark:text-white">
                        Crear cuenta
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={volverAEleccion}
                      className="self-start rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700 dark:border-zinc-600 dark:text-zinc-300 dark:hover:border-violet-500 dark:hover:bg-violet-950/50 dark:hover:text-violet-200"
                    >
                      ← Cambiar perfil
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 transition-opacity duration-300">
                    <div>
                      <label htmlFor="nombre" className={labelClass}>
                        Nombre
                      </label>
                      <input
                        id="nombre"
                        name="nombre"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.nombre}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Tu nombre completo"
                      />
                    </div>
                    <div>
                      <label htmlFor="correo" className={labelClass}>
                        Correo
                      </label>
                      <input
                        id="correo"
                        name="correo"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.correo}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="correo@ejemplo.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="edad" className={labelClass}>
                        Edad
                      </label>
                      <input
                        id="edad"
                        name="edad"
                        type="number"
                        min="13"
                        max="120"
                        required
                        value={form.edad}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Ej. 25"
                      />
                    </div>
                    <div>
                      <label htmlFor="contraseña" className={labelClass}>
                        Contraseña
                      </label>
                      <input
                        id="contraseña"
                        name="contraseña"
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={8}
                        value={form.contraseña}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Mínimo 8 caracteres"
                      />
                    </div>

                    {tipoUsuario === 'comprador' && (
                      <div>
                        <label htmlFor="ciudadComprador" className={labelClass}>
                          Ciudad o región (sin dirección puntual)
                        </label>
                        <input
                          id="ciudadComprador"
                          name="ciudadComprador"
                          type="text"
                          required
                          value={form.ciudadComprador}
                          onChange={handleChange}
                          className={inputClass}
                          placeholder="Ej. Medellín, Barranquilla, Pereira…"
                        />
                        <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                          TejIA normaliza mayúsculas y acentos para estimar despachos en la demo.
                        </p>
                      </div>
                    )}

                    {tipoUsuario === 'vendedor' && (
                      <>
                        <div>
                          <label htmlFor="producto" className={labelClass}>
                            Producto que desea vender
                          </label>
                          <input
                            id="producto"
                            name="producto"
                            type="text"
                            required
                            value={form.producto}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder="Ej. Mochila Wiwa Ribete claro"
                          />
                        </div>
                        <div>
                          <label htmlFor="caracteristicas" className={labelClass}>
                            Características del producto
                          </label>
                          <textarea
                            id="caracteristicas"
                            name="caracteristicas"
                            rows={4}
                            required
                            value={form.caracteristicas}
                            onChange={handleChange}
                            className={`${inputClass} resize-y min-h-[100px]`}
                            placeholder="Describe materiales, estado, medidas, etc."
                          />
                        </div>
                        <div>
                          <label htmlFor="categoriaProducto" className={labelClass}>
                            Categoría del producto
                          </label>
                          <select
                            id="categoriaProducto"
                            name="categoriaProducto"
                            required
                            value={form.categoriaProducto}
                            onChange={handleChange}
                            className={inputClass}
                          >
                            <option value="">Selecciona una categoría</option>
                            {CATEGORIAS.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="precioProducto" className={labelClass}>
                            Precio del producto
                          </label>
                          <input
                            id="precioProducto"
                            name="precioProducto"
                            type="number"
                            inputMode="decimal"
                            min={0}
                            step={1}
                            required
                            value={form.precioProducto}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder="Ej. 125000 (COP)"
                          />
                          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                            Debe ser mayor o igual a 0.
                          </p>
                        </div>
                        <div>
                          <p className={`${labelClass}`}>Comunidad / pueblo (obligatorio)</p>
                          <p className="mb-2 text-xs text-zinc-500 dark:text-zinc-400">
                            Elige la línea territorial que mejor represente tu referencia dentro del catálogo TejIA.
                          </p>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                            {ETIQUETAS_VENDEDOR.map((et) => (
                              <label
                                key={et}
                                className="flex cursor-pointer items-center gap-2 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] px-3 py-2 text-sm text-zinc-700 transition hover:border-amber-400/35 dark:text-zinc-300"
                              >
                                <input
                                  type="checkbox"
                                  checked={form.etiquetasVendedor.includes(et)}
                                  onChange={() => toggleEtiquetaVendedor(et)}
                                  className="h-4 w-4 rounded border-zinc-500 bg-zinc-800 text-amber-600 focus:ring-amber-600"
                                />
                                {et}
                              </label>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label htmlFor="ciudadVendedorProducto" className={labelClass}>
                            Ciudad o punto amplio desde donde despachará
                          </label>
                          <input
                            id="ciudadVendedorProducto"
                            name="ciudadVendedorProducto"
                            type="text"
                            required
                            value={form.ciudadVendedorProducto}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder="Ej. Santa Marta · Bogotá · Riohacha"
                          />
                          <label htmlFor="regionDepartamentoProducto" className={`${labelClass} mt-3`}>
                            Departamento o región general
                          </label>
                          <input
                            id="regionDepartamentoProducto"
                            name="regionDepartamentoProducto"
                            type="text"
                            required
                            value={form.regionDepartamentoProducto}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder="Ej. Magdalena, Cesar, Bogotá D.C.…"
                          />
                          <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                            Solo macro-ubicaciones; sirven para rutas ficticias y registro único por ciudad conocida en el mapa demo.
                          </p>
                        </div>
                      </>
                    )}

                    <button
                      type="submit"
                      className="mt-2 w-full rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-violet-500/40 active:scale-[0.98]"
                    >
                      Registrarse
                    </button>
                  </form>

                  {mensajeExito && tipoUsuario === 'comprador' && (
                    <div className="app-view-enter space-y-4">
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200">
                        ¡Cuenta lista! Explora el marketplace cuando quieras.
                      </div>
                      <button
                        type="button"
                        onClick={irAlMarketplace}
                        className="w-full rounded-2xl border border-violet-500/40 bg-violet-500/10 px-6 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-200"
                      >
                        Ir al marketplace
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
