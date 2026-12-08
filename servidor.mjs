// Sirve la maqueta en http://localhost:4321 para usarla como aplicación (no como archivo suelto).
// Uso: node servidor.mjs

import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const PUERTO = Number(process.env.PORT ?? 4321);
const PAGINA = new URL('./index.html', import.meta.url);

createServer(async (peticion, respuesta) => {
  const ruta = new URL(peticion.url ?? '/', 'http://localhost').pathname;
  if (peticion.method !== 'GET' || ruta !== '/') {
    respuesta.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    respuesta.end('No existe');
    return;
  }
  try {
    respuesta.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
    });
    respuesta.end(await readFile(PAGINA));
  } catch (error) {
    console.error(error);
    respuesta.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    respuesta.end('No se pudo leer la maqueta');
  }
}).listen(PUERTO, '127.0.0.1', () => {
  console.log(`Maqueta en http://localhost:${PUERTO}`);
});
