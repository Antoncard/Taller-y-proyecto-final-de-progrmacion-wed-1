// Película básica (la que nos llega en las listas de "populares" o cuando buscamos algo)
export interface Movie  {
    id: number;           // El ID que usa TMDB para identificar la peli (clave primaria)
    title: string;        // El título comercial de la película
    overview: string;     // El "resumen" o sinopsis para que el usuario sepa de qué trata
    poster_path: string;  // El pedazo de URL del póster (hay que pegarle la base de la imagen)
    backdrop_path: string; // El pedazo de URL para la imagen de fondo (la que es ancha)
    vote_average: number; // El puntaje promedio que le dan los usuarios (ej: 8.5)
    release_date: string; // Cuándo salió (formato año-mes-día)
    genre_ids: number[];  // Los IDs de los géneros (luego hay que cruzarlos con la lista de nombres)
}

// Lo que nos escupe la API cuando pedimos una lista (paginación básica)
export interface MovieResponse {
    page: number;          // En qué página estamos parados
    results: Movie[];      // El array de pelis que nos interesa renderizar
    total_pages: number;   // Cuántas páginas hay en total (útil para el scroll infinito)
    total_results: number; // Cuántas pelis hay en total en la base de datos
}

// Detalles extra de una sola peli (esto se pide cuando el usuario entra a ver "más información")
export interface MovieDetail extends Movie {
    runtime: number;           // Cuánto dura la peli en minutos (toca convertirlo a horas luego)
    genres: Genre[];           // Aquí ya vienen los objetos de género con sus nombres, no solo IDs
    bugdet: number;            // Cuánta plata se gastaron haciéndola (en USD)
    revenue: number;           // Cuánta plata recaudaron en cine (en USD)
    tagline: string;           // El eslogan o frase épica de la película
    original_language: string; // El idioma original (ej: "en", "es")
}

// Estructura simple para los géneros
export interface Genre {
    id: number;   // ID del género (ej: 28 para Acción)
    name: string; // Nombre del género (ej: "Acción")
}

// Los créditos: quiénes salen y quiénes trabajaron detrás de cámara
export interface Credits {
    cast: CastMember[]; // Los actores (el elenco)
    crew: CrewMember[]; // El equipo técnico (director, guionista, etc.)
}

// Datos básicos de un actor
export interface CastMember {
    id: number;
    name: string;
    character: string;           // Cómo se llama el personaje que interpreta
    profile_path: string | null; // Foto del actor (puede ser null si no tiene)
}

// Datos de alguien del staff
export interface CrewMember {
    id: number;
    name: string;
    job: string; // El cargo que ocupa (ej: "Director" o "Producer")
}