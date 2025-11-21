// ==========================
// 📚 Sistema de Gestión de Libros
// ==========================
const readline = require("readline");

// ==========================
// 🔸 Variables Globales
// ==========================
let pilaLibros = []; // Pila principal de libros (LIFO)
const generosValidos = ["ficción", "no ficción", "ciencia ficción", "fantasía", "misterio", "romance", "historia", "biografía", "autoayuda", "técnico"];
const formatosValidos = ["tapa dura", "tapa blanda", "ebook", "audiolibro", "digital"];
const estadosValidos = ["nuevo", "usado", "como nuevo", "excelente", "bueno"];
const idiomasValidos = ["español", "inglés", "francés", "alemán", "italiano", "portugués"];

// Interfaz readline (única instancia)
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// ==========================
// 🧱 Función Constructora de Libro
// ==========================
const crearLibro = (
  titulo,
  autor,
  genero,
  idioma,
  precio,
  formato,
  isbn,
  descripcion,
  estado,
  ubicacion,
  fecha_publicacion,
  editorial,
  paginas,
  dimensiones,
  peso
) => ({
  titulo,
  autor,
  genero,
  idioma,
  precio,
  formato,
  isbn,
  descripcion,
  estado,
  ubicacion,
  fecha_publicacion,
  editorial,
  paginas,
  dimensiones,
  peso,
  fecha_agregado: new Date().toLocaleString(),
});

// ==========================
// 🧮 Operaciones de la Pila
// ==========================
const agregarLibro = (libro) => pilaLibros.push(libro);

const quitarLibro = () => {
  if (pilaLibros.length === 0) return console.log("⚠️ No hay libros en la pila.");
  const eliminado = pilaLibros.pop();
  console.log(`🗑️ Libro eliminado: ${eliminado.titulo}`);
};

const mostrarPila = () => {
  console.log("\n📚 LISTA ACTUAL DE LIBROS:");
  if (pilaLibros.length === 0) return console.log("La pila está vacía.");
  pilaLibros.forEach((libro, i) => {
    console.log(`${i + 1}. ${libro.titulo} - ${libro.autor} (${libro.genero})`);
  });
  console.log(`\nTotal: ${pilaLibros.length} libros\n`);
};

const mostrarEstadisticas = () => {
  const total = pilaLibros.length;
  const precioTotal = pilaLibros.reduce((acc, l) => acc + l.precio, 0);
  const promedio = total ? (precioTotal / total).toFixed(2) : 0;

  console.log("\n📈 ESTADÍSTICAS DE LA COLECCIÓN:");
  console.log(`Total de libros: ${total}`);
  console.log(`Precio total: $${precioTotal}`);
  console.log(`Precio promedio: $${promedio}`);

  const distribucion = {};
  pilaLibros.forEach((l) => (distribucion[l.genero] = (distribucion[l.genero] || 0) + 1));
  console.log("\n📚 Distribución por género:");
  Object.entries(distribucion).forEach(([g, c]) => console.log(`- ${g}: ${c}`));
};

// ==========================
// 🏢 Mostrar libros por editorial (solo 5 libros)
// ==========================
const mostrarPorEditorial = (nombreEditorial) => {
  const librosEditorial = pilaLibros.filter(
    (libro) => libro.editorial.toLowerCase() === nombreEditorial.toLowerCase()
  );

  if (librosEditorial.length === 0) {
    console.log(`❌ No hay libros de la editorial "${nombreEditorial}".`);
    return;
  }

  const librosMostrar = librosEditorial.slice(0, 5);
  pilaLibros = [...librosMostrar];

  console.log(`\n🏢 Pila modificada: ahora solo contiene 5 libros de la editorial "${nombreEditorial}"`);
  librosMostrar.forEach((libro, i) => {
    console.log(`${i + 1}. ${libro.titulo} - ${libro.autor} (${libro.editorial})`);
  });
  console.log(`\n✅ Total de libros actuales en la pila: ${pilaLibros.length}\n`);
};

// 🔄 Reinicializar colección
function reinicializarLibros() {
  pilaLibros = librosIniciales();
  console.log("🔁 Colección reiniciada con 20 libros.");
}

// ==========================
// 📘 Colección Inicial de Libros
// ==========================
const librosIniciales = () => [
  crearLibro("1984", "George Orwell", "ficción", "inglés", 50, "tapa blanda", "ISBN009", "Distopía política y social.", "usado", "Estante B1", "1949", "Secker & Warburg", 328, "14x21cm", "500g"),
  crearLibro("El Hobbit", "J.R.R. Tolkien", "fantasía", "inglés", 65, "tapa blanda", "ISBN002", "Aventura en la Tierra Media.", "como nuevo", "Estante A2", "1937", "Allen & Unwin", 310, "15x22cm", "550g"),
  crearLibro("Cien años de soledad", "Gabriel García Márquez", "ficción", "español", 60, "tapa dura", "ISBN010", "Realismo mágico en Macondo.", "como nuevo", "Estante B2", "1967", "Sudamericana", 471, "15x22cm", "700g"),
  crearLibro("Dune", "Frank Herbert", "ciencia ficción", "inglés", 85, "tapa dura", "ISBN015", "Poder y religión en Arrakis.", "nuevo", "Estante B6", "1965", "Chilton Books", 688, "16x23cm", "900g"),
  crearLibro("Don Quijote de la Mancha", "Miguel de Cervantes", "ficción", "español", 90, "tapa dura", "ISBN011", "Clásico universal.", "excelente", "Estante B3", "1605", "Francisco de Robles", 863, "17x24cm", "1kg"),
  crearLibro("Rayuela", "Julio Cortázar", "ficción", "español", 65, "tapa dura", "ISBN022", "Novela experimental.", "excelente", "Estante F3", "1963", "Sudamericana", 736, "15x23cm", "900g"),
  crearLibro("El alquimista", "Paulo Coelho", "ficción", "portugués", 50, "tapa blanda", "ISBN020", "Viaje espiritual.", "nuevo", "Estante C2", "1988", "Rocco", 208, "14x20cm", "350g"),
  crearLibro("La sombra del viento", "Carlos Ruiz Zafón", "ficción", "español", 65, "tapa dura", "ISBN019", "Intriga en Barcelona.", "excelente", "Estante C1", "2001", "Planeta", 565, "15x23cm", "800g"),
  crearLibro("Los miserables", "Victor Hugo", "ficción", "francés", 70, "ebook", "ISBN012", "Justicia y redención.", "nuevo", "Digital", "1862", "A. Lacroix", 1463, "Digital", "0g"),
  crearLibro("El Silmarillion", "J.R.R. Tolkien", "fantasía", "inglés", 85, "tapa dura", "ISBN003", "Mitos de la Tierra Media.", "nuevo", "Estante A3", "1977", "Allen & Unwin", 365, "16x23cm", "850g"),
  crearLibro("Harry Potter y la piedra filosofal", "J.K. Rowling", "fantasía", "inglés", 55, "tapa dura", "ISBN013", "Inicio de la saga del joven mago.", "nuevo", "Estante B4", "1997", "Bloomsbury", 309, "14x21cm", "600g"),
  crearLibro("El Señor de los Anillos", "J.R.R. Tolkien", "fantasía", "inglés", 80, "tapa dura", "ISBN001", "Trilogía épica.", "nuevo", "Estante A1", "1954", "Allen & Unwin", 423, "15x22cm", "800g"),
  crearLibro("It", "Stephen King", "terror", "inglés", 75, "tapa blanda", "ISBN016", "Entidad maligna en Derry.", "como nuevo", "Estante B7", "1986", "Viking Press", 1138, "15x23cm", "950g"),
  crearLibro("Asesinato en el Orient Express", "Agatha Christie", "misterio", "inglés", 55, "tapa blanda", "ISBN018", "Crimen en un tren.", "excelente", "Estante B9", "1934", "Collins Crime Club", 256, "14x21cm", "480g"),
  crearLibro("Orgullo y prejuicio", "Jane Austen", "romance", "inglés", 50, "tapa dura", "ISBN017", "Historia clásica de amor.", "nuevo", "Estante B8", "1813", "T. Egerton", 432, "15x22cm", "700g"),
  crearLibro("El Hobbit", "J.R.R. Tolkien", "fantasía", "inglés", 65, "tapa blanda", "ISBN002", "Viaje de Bilbo Bolsón.", "nuevo", "Estante A2", "1937", "Allen & Unwin", 310, "15x22cm", "550g"),
  crearLibro("Beren y Lúthien", "J.R.R. Tolkien", "fantasía", "inglés", 60, "tapa dura", "ISBN006", "Historia de amor inmortal.", "nuevo", "Estante A6", "2017", "Allen & Unwin", 288, "15x22cm", "650g"),
  crearLibro("Las cartas de Tolkien", "J.R.R. Tolkien", "biografía", "inglés", 75, "tapa blanda", "ISBN008", "Correspondencia personal.", "nuevo", "Estante A8", "1981", "Allen & Unwin", 480, "14x21cm", "600g"),
  crearLibro("Cuentos inconclusos", "J.R.R. Tolkien", "fantasía", "inglés", 70, "tapa dura", "ISBN004", "Relatos complementarios.", "nuevo", "Estante A4", "1980", "Allen & Unwin", 400, "16x23cm", "820g"),
  crearLibro("La casa de los espíritus", "Isabel Allende", "ficción", "español", 60, "tapa dura", "ISBN023", "Saga familiar mágica.", "nuevo", "Estante F4", "1982", "Plaza & Janés", 490, "15x22cm", "750g"),
];

// ==========================
// 🖥️ Menú Interactivo
// ==========================
const mostrarMenu = () => {
  console.log(`
===== 📚 MENÚ DEL SISTEMA =====
0.console.log("9. Funcionalidades de búsqueda (.find())");

1. Mostrar pila actual
2. Agregar 10 libros
3. Quitar 5 libros
4. Mostrar estadísticas
5. Reinicializar con 20 libros
6. Listar todos los libros con .map (Título, Autor, Editorial, Precio)
7. Mostrar libros de una editorial (máx. 5)
8. Salir
9. Aplicar descuento del 20% a todos los libros
10. Obtener libros con precio mayor a 50
11. Generar 10 iteraciones manteniendo el mismo TÍTULO11
12. Ordenar libros por número de páginas
13. Libros caros mayores a 11 USD
14. Libros con menos de 100 páginas
15. Libros caros mayores a 20 USD ordenados
16. Libros ordenados por cantidad de páginas

==============================
`);


  rl.question("Seleccione una opción: ", (opcion) => {
    switch (opcion) {
      case "1":
        mostrarPila();
        mostrarMenu();
        break;

      // ✅ CASO 2 RESTAURADO (Agregar 10 libros)
      case "2":
        const nuevosLibros = [
          crearLibro("Inferno", "Dan Brown", "ficción", "inglés", 60, "tapa blanda", "ISBN030", "Thriller histórico.", "nuevo", "Estante D1", "2013", "Doubleday", 480, "15x22cm", "700g"),
          crearLibro("La Odisea", "Homero", "historia", "griego", 45, "tapa dura", "ISBN031", "Poema épico clásico.", "nuevo", "Estante D2", "800 a.C.", "Antigua Grecia", 541, "16x23cm", "800g"),
          crearLibro("El nombre del viento", "Patrick Rothfuss", "fantasía", "inglés", 75, "tapa dura", "ISBN032", "Crónica del asesino de reyes.", "nuevo", "Estante D3", "2007", "DAW Books", 662, "15x23cm", "850g"),
          crearLibro("Drácula", "Bram Stoker", "terror", "inglés", 60, "tapa dura", "ISBN033", "Clásico del vampirismo.", "usado", "Estante D4", "1897", "Archibald Constable", 418, "14x22cm", "720g"),
          crearLibro("Fahrenheit 451", "Ray Bradbury", "ciencia ficción", "inglés", 55, "tapa blanda", "ISBN034", "Sociedad sin libros.", "nuevo", "Estante D5", "1953", "Ballantine Books", 256, "14x21cm", "500g"),
          crearLibro("El Principito", "Antoine de Saint-Exupéry", "ficción", "francés", 40, "tapa blanda", "ISBN035", "Fábula filosófica.", "nuevo", "Estante D6", "1943", "Reynal & Hitchcock", 96, "13x20cm", "300g"),
          crearLibro("Moby Dick", "Herman Melville", "ficción", "inglés", 65, "tapa dura", "ISBN036", "Caza del gran cachalote.", "excelente", "Estante D7", "1851", "Harper & Brothers", 635, "15x22cm", "950g"),
          crearLibro("Crimen y castigo", "Fiódor Dostoyevski", "ficción", "ruso", 70, "tapa dura", "ISBN037", "Conflicto moral y psicológico.", "nuevo", "Estante D8", "1866", "The Russian Messenger", 671, "16x23cm", "880g"),
          crearLibro("Los juegos del hambre", "Suzanne Collins", "ficción", "inglés", 55, "tapa blanda", "ISBN038", "Lucha por la supervivencia.", "nuevo", "Estante D9", "2008", "Scholastic Press", 374, "14x21cm", "600g"),
          crearLibro("El código Da Vinci", "Dan Brown", "misterio", "inglés", 70, "tapa blanda", "ISBN039", "Misterio religioso y arte.", "nuevo", "Estante D10", "2003", "Doubleday", 689, "15x23cm", "800g"),
        ];

        nuevosLibros.forEach(agregarLibro);
        console.log("✅ 10 libros agregados a la pila.");
        mostrarMenu();
        break;

      case "3":
        for (let i = 0; i < 5; i++) quitarLibro();
        mostrarMenu();
        break;

      case "4":
        mostrarEstadisticas();
        mostrarMenu();
        break;

      case "5":
        reinicializarLibros();
        mostrarMenu();
        break;

        case "0":
    funcionalidadesFind();
    break;


      case "6":
        console.log("\n📖 Listado general de libros:\n");
        const lista = pilaLibros.map(
          (libro, i) =>
            `${i + 1}. Título: ${libro.titulo} | Autor: ${libro.autor} | Editorial: ${libro.editorial} | Precio: $${libro.precio}`
        );
        lista.forEach((linea) => console.log(linea));
        console.log(`\nTotal de libros listados: ${pilaLibros.length}\n`);
        mostrarMenu();
        break;

      case "7":
        rl.question("Ingrese el nombre de la editorial que desea consultar: ", (nombre) => {
          mostrarPorEditorial(nombre);
          mostrarMenu();
        });
        break;
        case "9":
           aplicarDescuento();
  mostrarMenu();
  break;



  case "10":
    // El filtro y la tabla ya se muestran al inicio del programa
    mostrarLibrosMayor50();
    mostrarMenu();
    break;  

   case "11":
        console.log("\n🔁 10 ITERACIONES:\n");
        console.table(crear10IteracionesTitulo());
        mostrarMenu();
        break;

        case "12":
  ordenarPorPaginas();
  mostrarMenu();
  break;


  case "13":
  librosCarosMayor11();
  mostrarMenu();
  break;

  case "14":
  librosMenos100Paginas();
  mostrarMenu();
  break;

  case "15":
  librosCarosMayor20Ordenados();
  mostrarMenu();
  break;

case "16":
  librosPorPaginasOrdenados();
  mostrarMenu();
  break;



      case "8":
        console.log("👋 Saliendo del sistema...");
        rl.close();
        break;

      default:
        console.log("⚠️ Opción no válida.");
        mostrarMenu();
        break;
    }
  });
};

// ==========================
// 🚀 Inicio del Programa
// ==========================
function iniciarMenu() {
  reinicializarLibros();
  mostrarEstadisticas();
  mostrarMenu();
}
iniciarMenu();

// ==========================
// 💸 Agregar descuento del 20% a cada libro (Array Methods + Spread)
// ==========================
const aplicarDescuento = () => {
  if (pilaLibros.length === 0) {
    console.log("⚠️ No hay libros en la pila para aplicar el descuento.");
    return;
  }

  const librosConDescuento = pilaLibros.map((libro) => ({
    Titulo: libro.titulo,
    Autor: libro.autor,
    Editorial: libro.editorial,
    Precio: libro.precio,
    Descuento: "20%"
  }));

  console.log("\n📊 TABLA DE LIBROS CON DESCUENTO APLICADO:\n");
  console.table(librosConDescuento);
};


// ==========================
// obtener libro con precio mayor a 50
//
const mostrarLibrosMayor50 = () => {
  if (pilaLibros.length === 0) {
    console.log("⚠️ No hay libros para filtrar.");
    return;
  }
const librosmayores50 = pilaLibros.filter(libro => libro.precio > 50); 
console.log("\n📘 LIBROS CON PRECIO MAYOR A 50 USD:\n");
console.table(
librosmayores50.map(libro => ({
  Titulo: libro.titulo,
  Autor: libro.autor,
  Precio: libro.precio
})) 
);
};





// 3. Crear 10 nuevas iteraciones manteniendo solo el título
const crear10IteracionesTitulo = () => {
  return Array.from({ length: 10 }, (_, i) => ({
    iteracion: i + 1,
    titulo: pilaLibros[i % pilaLibros.length].titulo
  }));
};

// ==========================
// 🔢 Ordenar libros por número de páginas (mayor → menor)
// ==========================
const ordenarPorPaginas = () => {
  if (pilaLibros.length === 0) {
    console.log("⚠️ No hay libros para ordenar.");
    return;
  }

  const ordenados = [...pilaLibros].sort((a, b) => b.paginas - a.paginas);

  console.log("\n📚 LIBROS ORDENADOS POR NÚMERO DE PÁGINAS (Mayor → Menor):\n");
  console.table(
    ordenados.map(libro => ({
      Título: libro.titulo,
      Autor: libro.autor,
      Editorial: libro.editorial,
      Páginas: libro.paginas
    }))
  );
};



// =====================================================
// 1. Libros caros mayores a 11 USD (filter + map)
// =====================================================
const librosCarosMayor11 = () => {

  // Filtrar los libros cuyo precio sea mayor a 11 USD
  const resultado = pilaLibros
    .filter(libro => libro.precio > 11)  // ← FILTRO

    // Resumir solo título, autor y precio
    .map(libro => ({                     // ← MAPEO
      Titulo: libro.titulo,
      Autor: libro.autor,
      Precio: libro.precio
    }));

  console.log("\n💵 LIBROS CAROS MAYORES A 11 USD:\n");
  console.table(resultado);
};


// =====================================================
// 2. Libros con menos de 100 páginas (filter + map)
// =====================================================
const librosMenos100Paginas = () => {

  // Filtrar libros con menos de 100 páginas
  const resultado = pilaLibros
    .filter(libro => libro.paginas < 100)  // ← FILTRO

    // Resumir título, autor, editorial y páginas
    .map(libro => ({                       // ← MAPEO
      Titulo: libro.titulo,
      Autor: libro.autor,
      Editorial: libro.editorial,
      Paginas: libro.paginas
    }));

  console.log("\n📘 LIBROS CON MENOS DE 100 PÁGINAS:\n");
  console.table(resultado);
};


// =====================================================
// 3. Libros caros mayores a 20 USD ordenados (filter + sort + map)
// =====================================================
const librosCarosMayor20Ordenados = () => {

  const resultado = pilaLibros
    .filter(libro => libro.precio > 20)      // ← FILTRO

    // Ordenar de mayor a menor precio
    .sort((a, b) => b.precio - a.precio)     // ← ORDENAMIENTO

    // Resumir valores importantes
    .map(libro => ({                         // ← MAPEO
      Titulo: libro.titulo,
      Autor: libro.autor,
      Precio: libro.precio
    }));

  console.log("\n💰 LIBROS CAROS MAYORES A 20 USD ORDENADOS (Mayor → Menor):\n");
  console.table(resultado);
};


// =====================================================
// 4. Libros ordenados por cantidad de páginas (sort + map)
// =====================================================
const librosPorPaginasOrdenados = () => {

  const resultado = pilaLibros
    // Ordenar del libro con más páginas al de menos
    .sort((a, b) => b.paginas - a.paginas)   // ← ORDENAMIENTO

    // Resumir datos solicitados
    .map(libro => ({                         // ← MAPEO
      Titulo: libro.titulo,
      Autor: libro.autor,
      Editorial: libro.editorial,
      Paginas: libro.paginas
    }));

  console.log("\n📚 LIBROS ORDENADOS POR PÁGINAS (Mayor → Menor):\n");
  console.table(resultado);
};

// ==============================================
// 🔍 Funcionalidades de Búsqueda con Array.find()
// ==============================================
function funcionalidadesFind() {
  console.log("\n===== 🔍 FUNCIONALIDADES DE BÚSQUEDA (.find()) =====");

  console.log(`
  Selecciona una búsqueda:

  1. Buscar libro por TÍTULO
  2. Buscar libro por AUTOR
  3. Buscar libro por FECHA DE PUBLICACIÓN
  4. Buscar libro por GÉNERO
  5. Buscar libro por IDIOMA
  6. Ejecutar 10 búsquedas diferentes
  0. Volver al menú
  `);

  rl.question("Seleccione una opción: ", (op) => {
    switch (op) {

      // 1. Buscar por título
      case "1":
        rl.question("Ingrese el título a buscar: ", (titulo) => {
          const resultado = pilaLibros.find(
            (libro) => libro.titulo.toLowerCase() === titulo.toLowerCase()
          );
          console.log("Resultado: ", resultado || "❌ No encontrado");
          funcionalidadesFind();
        });
        break;

      // 2. Buscar por autor
      case "2":
        rl.question("Ingrese el autor a buscar: ", (autor) => {
          const resultado = pilaLibros.find(
            (libro) => libro.autor.toLowerCase() === autor.toLowerCase()
          );
          console.log("Resultado: ", resultado || "❌ No encontrado");
          funcionalidadesFind();
        });
        break;

      // 3. Buscar por fecha de publicación
      case "3":
        rl.question("Ingrese el año de publicación: ", (fecha) => {
          const resultado = pilaLibros.find(
            (libro) => String(libro.fechaPublicacion) === fecha.trim()
          );
          console.log("Resultado: ", resultado || "❌ No encontrado");
          funcionalidadesFind();
        });
        break;

      // 4. Buscar por género
      case "4":
        rl.question("Ingrese el género a buscar: ", (genero) => {
          const resultado = pilaLibros.find(
            (libro) => libro.genero.toLowerCase() === genero.toLowerCase()
          );
          console.log("Resultado: ", resultado || "❌ No encontrado");
          funcionalidadesFind();
        });
        break;

      // 5. Buscar por idioma
      case "5":
        rl.question("Ingrese el idioma a buscar: ", (idioma) => {
          const resultado = pilaLibros.find(
            (libro) => libro.idioma.toLowerCase() === idioma.toLowerCase()
          );
          console.log("Resultado: ", resultado || "❌ No encontrado");
          funcionalidadesFind();
        });
        break;

      // 6. Crear 10 búsquedas automáticas
      case "6":
        console.log("\n===== 🔎 10 BÚSQUEDAS AUTOMÁTICAS =====");

        const ejemplos = [
          pilaLibros[0]?.titulo,
          pilaLibros[1]?.titulo,
          "noexiste",
          pilaLibros[0]?.autor,
          pilaLibros[1]?.autor,
          String(pilaLibros[0]?.fechaPublicacion),
          pilaLibros[0]?.genero,
          pilaLibros[1]?.genero,
          pilaLibros[0]?.idioma,
          "español"
        ];

        ejemplos.forEach((item, index) => {
          const res = pilaLibros.find(
            (libro) =>
              libro.titulo === item ||
              libro.autor === item ||
              String(libro.fechaPublicacion) === item ||
              libro.genero === item ||
              libro.idioma === item
          );
          console.log(`${index + 1}. Buscando "${item}" →`, res || "❌ No encontrado");
        });

        console.log("==================================================\n");
        funcionalidadesFind();
        break;

      case "0":
        mostrarMenu();
        break;

      default:
        console.log("❌ Opción inválida");
        funcionalidadesFind();
        break;
    }
  });
}
