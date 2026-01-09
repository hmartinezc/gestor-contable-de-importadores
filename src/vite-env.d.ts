/**
 * Declaraciones de tipos para Vite
 * 
 * Permite importar archivos CSS como strings usando ?inline
 */

// Módulos CSS inline (Vite)
declare module '*.css?inline' {
  const content: string;
  export default content;
}

// Módulos CSS como módulos (si se usan)
declare module '*.css' {
  const classes: { [key: string]: string };
  export default classes;
}

// SVG como componentes (si se necesita)
declare module '*.svg' {
  const content: string;
  export default content;
}
