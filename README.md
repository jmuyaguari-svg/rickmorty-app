# Rick and Morty App - Angular + Ionic

Aplicación móvil que consume la API pública [The Rick and Morty API](https://rickandmortyapi.com/api).

## API elegida
The Rick and Morty API: API REST pública y gratuita, sin autenticación, que devuelve JSON con personajes, ubicaciones y episodios.

## Funcionalidades
- Listado de personajes con scroll infinito (paginación)
- Búsqueda por nombre
- Vista de detalle de cada personaje

## Estructura
- `src/app/models/` - Interfaces TypeScript
- `src/app/services/` - Servicio HTTP
- `src/app/pages/` - Páginas (listado y detalle)

## Cómo ejecutar
1. Clonar el repositorio: `git clone https://github.com/jmuyaguari-svg/rickmorty-app.git`
2. Entrar a la carpeta: `cd rickmorty-app`
3. Instalar dependencias: `npm install`
4. Instalar Ionic CLI (si no lo tienes): `npm install -g @ionic/cli`
5. Ejecutar: `ionic serve`