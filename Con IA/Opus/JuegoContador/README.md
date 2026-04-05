# JuegoContador 🎯

App web en React donde los usuarios compiten contra sí mismos intentando clickear la mayor cantidad de veces un botón durante 5 segundos.

## Cómo correr el proyecto en un entorno local

### Requisitos previos

- [Node.js](https://nodejs.org/) (v18 o superior)
- npm (incluido con Node.js)

### Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
cd JuegoContador
```

2. Instalar las dependencias:

```bash
npm install
```

3. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

4. Abrir el navegador en la URL que se indica en la terminal (por defecto `http://localhost:5173`).

### Build de producción

```bash
npm run build
npm run preview
```

## Cómo jugar

1. Presionar el botón **Iniciar**.
2. Esperar la cuenta regresiva: **Preparados** → **Listos** → **¡Ya!**
3. Clickear el botón **¡Click!** la mayor cantidad de veces posible en 5 segundos.
4. Al finalizar el tiempo, se muestra el resultado. Si se superó el puntaje máximo, se actualiza.
5. Presionar **Jugar de nuevo** para intentarlo otra vez.

## Tecnologías utilizadas

- **React 19** — Biblioteca de UI
- **Vite** — Bundler y servidor de desarrollo
- **TypeScript** — Tipado estático
- **CSS** — Estilos personalizados (sin librerías de componentes)

## Supuestos y consideraciones

- Se optó por **no utilizar** una librería de componentes externa (como MUI) dado que la interfaz es lo suficientemente simple y los estilos CSS puros resultan más livianos y directos para este caso.
- La cuenta regresiva muestra los mensajes **"Preparados"**, **"Listos"** y **"¡Ya!"** con intervalos de 1 segundo entre cada uno. El botón de click se habilita 1 segundo después de mostrar "¡Ya!", dando tiempo al usuario a prepararse.
- El **puntaje máximo** persiste únicamente durante la sesión (mientras la pestaña esté abierta). No se almacena en `localStorage` ni en base de datos, ya que no fue requerido.
- Se utilizan **componentes funcionales** con hooks (`useState`, `useRef`, `useCallback`, `useEffect`) según lo solicitado.
- Se limpian los timers correctamente al desmontar el componente para evitar memory leaks.
