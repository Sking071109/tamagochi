# Tamagotchi v1.0 — Programación Orientada a Objetos — El Arquitecto
## M4L2 · LevelUp Code Bootcamp 2026

---

> **Te encuentras revisando unos componentes del proyecto de la semana pasada cuando de repente entra un correo de tu Tech Lead con prioridad alta.**
> 
> **De:** Tech Lead (Área de Desarrollo)
> **Asunto:** SPRINT URGENTE - Proyecto "Tamagotchi"
> 
> *Equipo,*
> *Acabamos de cerrar un trato con "RetroToys", una pequeña empresa de juguetes que quiere lanzar una nueva línea de mascotas virtuales y necesita nuestro software para el prototipo.*
> *El equipo de Frontend y los diseñadores ya entregaron el proyecto: la interfaz, el motor de sonido y los assets están listos. Pero tenemos un problema grave: el producto es un cascarón vacío. La mascota no tiene lógica interna, no sabe comer, no se cansa y no reacciona a los botones.*
> *Necesito que un desarrollador Backend entre al motor del juego y le dé vida a esta entidad antes de la demo de hoy. Tienen 40 minutos. Confío en ustedes.*

---

## Tus tickets
Tu único campo de batalla para este sprint es el archivo `pet.js`.

### 🎫 Ticket 1 — Métodos de acción base
El Tamagotchi necesita poder interactuar con el usuario para sobrevivir. Debes implementar la lógica de los métodos `obtenerEstado`, `feed`, `play`, `clean` y `medicate`.

**Qué usar:** `this`, `Math.min`, `Math.max`
**Dónde está:** La primera mitad de tu archivo `pet.js`

### 🔥 Ticket 2 — Comportamiento avanzado (Bonus)
Si el MVP (Producto Mínimo Viable) del Ticket 1 ya funciona y el cliente está contento, pasa a las mecánicas avanzadas. Implementa el regaño (`scold`) con sus consecuencias y el sistema de descanso (`sleep`).

**Qué usar:** Operadores booleanos (`!`) y lógica condicional.
**Dónde está:** Justo debajo del Ticket 1 en `pet.js`

---

## Si te bloqueas

**En los topes de estadísticas (Ticket 1):**
No puedes permitir que el hambre o la salud pasen de 100, ni que bajen de 0. El cliente lo reportará como un bug.
- Para subir un valor con límite de 100:
  `this.propiedad = Math.min(100, this.propiedad + cantidad);`
- Para bajar un valor con límite de 0:
  `this.propiedad = Math.max(0, this.propiedad - cantidad);`

**Al llamar a otros métodos (Ticket 1 y 2):**
Para que la mascota gane experiencia, debes usar el método interno de amistad. Al estar dentro de la misma clase, se llama igual que una propiedad, usando `this`:
`this._addFriendship(20);` *(No olvides los paréntesis al final o el método no se ejecutará)*.

**En el manejo del sueño (Ticket 2):**
El botón de dormir funciona como un interruptor. Apaga y prende.
Para invertir el estado actual de un booleano (true/false) sin escribir un bloque `if/else`, usa el operador `!`:
`this.sleeping = !this.sleeping;`

---

## Regla de oro

> Implementa y prueba un solo botón a la vez.
> Programa `feed()`, guarda el archivo, ve al navegador y dale de comer a la mascota. 
> Si la barra sube y el bicho reacciona, el ticket está en verde y pasas al siguiente.
> Si intentas programar los 7 métodos de corrido sin probar, encontrar el error antes de la demo será una pesadilla.

Suerte en el sprint. 🎮