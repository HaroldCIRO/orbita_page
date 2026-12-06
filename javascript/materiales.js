/* =====================================================================
   MATERIALES Y ACABADOS — ÚNICO ARCHIVO QUE HAY QUE EDITAR
   ---------------------------------------------------------------------
   AGREGAR:   copia un bloque { ... } y pégalo dentro de la lista.
   EDITAR:    cambia los textos de su bloque.
   ELIMINAR:  borra el bloque o pon activo: false.
   ORDEN:     es el mismo orden de esta lista.
   FOTO:      guarda la imagen en /img/materiales/ y pon su ruta en "imagen".
              Si "imagen" está vacío se muestra un fondo de color.
   CATEGORÍAS: se crean solas; los filtros se generan con las categorías usadas.
   Campos opcionales: caracteristicas, destacado, provisional.
   "provisional: true" muestra la etiqueta "Contenido provisional":
   quítala cuando la carpintería confirme el dato.
   ===================================================================== */
const MATERIALES = [
    { id: "madera-nogal", nombre: "Nogal", categoria: "Maderas", descripcion: "Madera de tono cálido y veta marcada, presente en varios de nuestros diseños.", imagen: "", caracteristicas: ["Veta natural", "Tono cálido"], destacado: true, activo: true, provisional: true },
    { id: "madera-natural", nombre: "Madera natural", categoria: "Maderas", descripcion: "Acabado que deja a la vista la textura propia de la madera.", imagen: "", caracteristicas: [], destacado: false, activo: true, provisional: true },
    { id: "iluminacion-led", nombre: "Iluminación LED cálida", categoria: "Iluminación", descripcion: "Luz integrada que resalta cada pieza y da ambiente al espacio.", imagen: "", caracteristicas: ["Luz cálida"], destacado: false, activo: true, provisional: true }
    // { id: "material-nuevo", nombre: "", categoria: "", descripcion: "", imagen: "/img/materiales/archivo.jpg", caracteristicas: [], destacado: false, activo: true },
];