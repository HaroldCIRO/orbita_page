/* =====================================================================
   PROCESOS DE FABRICACIÓN y ANTES Y DESPUÉS — archivo de contenido
   Procesos: cambia "imagen" por la ruta de tu foto (ej. "/img/procesos/corte.jpg").
             Para un video agrega  video: "/video/corte.mp4"  (opcional).
             Sin imagen se muestra un fondo de color.
   Antes y después: un proyecto solo aparece si tiene "antes" Y "despues".
             Usa fotos del mismo encuadre y proporción.
   ===================================================================== */
const PROCESOS = [
    { nombre: "Selección y preparación de materiales", descripcion: "Elegimos y preparamos la madera y los herrajes que usará tu proyecto.", imagen: "", video: "", activo: true },
    { nombre: "Medición y corte", descripcion: "Tomamos las medidas del espacio y cortamos cada pieza con precisión.", imagen: "", video: "", activo: true },
    { nombre: "Ensamblaje y fabricación", descripcion: "Armamos los módulos y damos forma al mueble en el taller.", imagen: "", video: "", activo: true },
    { nombre: "Lijado y acabados", descripcion: "Lijamos y aplicamos el acabado para lograr el tono y la textura definidos.", imagen: "", video: "", activo: true },
    { nombre: "Instalación y resultado final", descripcion: "Instalamos la pieza en tu espacio y revisamos los detalles.", imagen: "", video: "", activo: true }
];
const ANTES_DESPUES = [
    // EJEMPLO PROVISIONAL con fotos de muestra: reemplaza por fotos reales o bórralo.
    { titulo: "Ejemplo de comparación (provisional)", descripcion: "Reemplaza estas fotos por el estado inicial y el resultado de un proyecto real.", antes: "/img/banner_2.png", despues: "/img/Closet_Vestier_1.jpg", activo: true }
];