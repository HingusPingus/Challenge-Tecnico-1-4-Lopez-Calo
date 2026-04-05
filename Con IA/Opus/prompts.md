# Prompts utilizados

<details>
<summary><strong>Prompt 1:</strong> Crear el proyecto JuegoContador</summary>

### Prompt

> Challenge Técnico - React
>
> **Contexto:** El presente documento refiere a un desafío técnico real de una empresa, para el puesto de Desarrollador FrontEnd React Junior.
>
> **Resumen:** Desarrollar en React un juego muy simple en el que los usuarios puedan competir contra sí mismos intentando clickear la mayor cantidad de veces posible un botón durante 5 segundos.
>
> **Descripción del ejercicio:** Crear una App web en React llamada "JuegoContador" que muestre en todo momento:
> - Dos botones: uno para iniciar el juego y otro para clickear durante el mismo
> - Un indicador de puntaje máximo iniciado en 0
>
> Al presionar el botón de inicio, dicho botón debe deshabilitarse y el componente debe mostrar una cuenta regresiva visual con los mensajes "Preparados","Listos" y "Ya" en intervalos de 1 segundo.
>
> Al mostrarse el "Ya", el botón para clickear debe habilitarse durante 5 segundos, permitiendo al usuario clickear tantas veces como desee. El usuario debe poder ver durante el juego el tiempo restante disponible para clickear el botón y el contador actual.
>
> Concluido el tiempo, el botón para clickear debe deshabilitarse, el botón para iniciar debe habilitarse nuevamente y, en caso de que se haya superado el puntaje máximo, el valor mostrado debe cambiar por el actual.
>
> **Requisitos:**
> 1. Crea una App web en React llamada "JuegoContador".
> 2. Incluir los estados internos necesarios para cumplir con la funcionalidad detallada.
> 3. Definir una distribución de elementos en la pantalla simple y funcional.
> 4. Resolver la necesidad utilizando componentes funcionales.
> 5. Mostrar la información solicitada con los elementos HTML que considere más apropiados según el caso.
> 6. Puedes utilizar una librería de componentes (como MUI) si lo consideras útil y simplifica la tarea.
> 7. Puedes agregar estilos o elementos visuales adicionales para hacer el juego de contador más atractivo.
> 8. Entregar el código en un repositorio de GitHub público. Se deberá incluir un README con instrucciones precisas y claras sobre cómo correr la solución en un entorno local.
> 9. Se evaluará la prolijidad del código, su mantenibilidad y el uso de buenas prácticas de programación.
> 10. El enunciado es suficientemente explicativo para avanzar, y no se responderán preguntas. En caso de algún supuesto o consideración que consideres relevante para la solución, por favor incluirlo en una sección aparte dentro del mismo README.

### Resultado

Se creó el proyecto completo con:

- **React + Vite + TypeScript**
- Componente funcional `JuegoContador` con hooks (`useState`, `useRef`, `useCallback`, `useEffect`)
- Cuenta regresiva visual: "Preparados" → "Listos" → "¡Ya!"
- Timer de 5 segundos con contador de clicks y tiempo restante visible
- Puntaje máximo que se actualiza al superar el récord
- Estilos CSS con animaciones
- README con instrucciones y supuestos

</details>

<details>
<summary><strong>Prompt 2:</strong> Cambiar botón de click por un área</summary>

### Prompt

> ¿Podrías hacer que la zona para hacer click sea un área en vez de un botón?

### Resultado

Se reemplazó el botón de click por un `div` con `role="button"` que funciona como área grande de click:

- Área de 200px de alto y ancho completo
- Gris y deshabilitada fuera del juego
- Roja y clickeable durante los 5 segundos de juego
- Efecto de escala al hacer click y hover
- Accesible por teclado (Enter/Espacio)

</details>
