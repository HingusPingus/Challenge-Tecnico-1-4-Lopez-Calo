# JuegoContador

Aplicación web en React desarrollada para el challenge técnico FrontEnd React Junior.

## Descripción

Juego simple de reflejos en el que el usuario debe presionar un botón la mayor cantidad de veces posible durante 5 segundos.

La app muestra:

- botón para iniciar la partida
- botón para sumar clicks durante el juego
- puntaje máximo
- puntaje actual
- tiempo restante
- cuenta regresiva visual con los mensajes `Preparados`, `Listos` y `Ya`

## Tecnologías

- React 18
- Vite 5
- CSS puro

## Requisitos previos

- Node.js 20 o superior
- npm 10 o superior

## Cómo ejecutar el proyecto en local

1. Instalar dependencias:

   ```bash
   npm install
   ```

2. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

3. Abrir en el navegador la URL que muestre Vite, normalmente:

   ```bash
   http://localhost:5173
   ```

## Scripts disponibles

- `npm run dev`: levanta el entorno de desarrollo.
- `npm run build`: genera la versión de producción en `dist/`.
- `npm run preview`: previsualiza el build generado.

## Comportamiento implementado

- El puntaje máximo inicia en `0`.
- Al presionar `Iniciar juego`, el botón de inicio se deshabilita.
- La cuenta regresiva muestra `Preparados`, `Listos` y `Ya` en intervalos de 1 segundo.
- Al mostrarse `Ya`, el botón de click queda habilitado durante 5 segundos.
- Durante la partida se muestran el tiempo restante y el puntaje actual en tiempo real.
- Al finalizar el tiempo, el botón de click se deshabilita y el botón de inicio vuelve a habilitarse.
- Si el puntaje actual supera el máximo histórico, se actualiza automáticamente.

## Supuestos y consideraciones

- Se utilizó JavaScript con React funcional para mantener la solución simple y alineada con el alcance del desafío.
- El tiempo restante se muestra con un decimal para dar mejor feedback visual al usuario.
- El puntaje máximo se conserva durante la sesión actual del navegador, pero no se persiste en almacenamiento local porque el enunciado no lo solicita.
- El diseño busca ser simple, claro y visualmente atractivo sin agregar dependencias extra.

## Estructura principal

- `src/App.jsx`: lógica del juego y render principal.
- `src/styles.css`: estilos de la interfaz.
- `src/main.jsx`: punto de entrada de React.

## Estado de validación

La solución fue validada en este entorno con los siguientes pasos:

- `npm install` ejecutado correctamente.
- `npm run build` ejecutado correctamente.

Se detectó que la terminal de VS Code no tenía actualizado el `PATH` hacia Node.js, por eso la tarea de desarrollo quedó configurada con rutas absolutas para evitar ese problema.