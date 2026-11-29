// Canal URES TV del cliente. Si cambia la señal, se actualiza aquí y en la CSP de
// next.config.ts (media-src / connect-src), que importa estas constantes.
// Si cambia el enlace de la app, hay que regenerar también el QR (ver CANAL_APP_QR).

/** Señal en vivo (HLS) del servidor del canal. Debe ser https. */
export const CANAL_SENAL_HLS = "https://movil.ejeserver.com/live/urestv.m3u8";

/** Página de descarga de la app Android (AppCreator24). */
export const CANAL_APP_URL = "https://www.appcreator24.com/app4196310-a58bwd";

/**
 * Código QR de descarga: imagen propia en public/, generada a partir de CANAL_APP_URL.
 * No se actualiza sola: si CANAL_APP_URL cambia, hay que volver a generarla (SVG, corrección
 * de errores M o superior y margen de 4 módulos). Antes se usaba el QR externo de AppCreator24,
 * que no cargaba en el sitio publicado.
 */
export const CANAL_APP_QR = "/qr-ures-tv.svg";

export const CANAL_NOMBRE = "URES TV";

/** Origen (protocolo + dominio) de una URL, para la CSP. */
export const origen = (url: string) => new URL(url).origin;
