// ============================================================
//  pet.js — La clase central de tu Tamagotchi
//  M4L2 · LevelUp Code Bootcamp 2026
// ============================================================
//  INSTRUCCIONES:
//  → Este es el único archivo que debes editar.
//  → Todo lo demás (UI, sonidos, movimiento) ya está resuelto.
//  → Tu trabajo: implementar los métodos de la mascota.
//
//  🎫 TICKET 1 — Métodos de acción (20 min)
//       Paso 0: obtenerEstado()
//       Paso 1: feed()
//       Paso 2: play()
//       Paso 3: clean()
//       Paso 4: medicate()
//
//  🔥 TICKET 2 — Comportamiento avanzado — BONUS (15 min)
//       Paso 5: scold()
//       Paso 6: sleep()
// ============================================================
import { EVOLUTION, DECAY } from './constants.js';

export class Pet {

  // ✅ DADO — El constructor ya está configurado.
  // No lo toques — concéntrate en los métodos de abajo.
  constructor(name) {
    this.name       = name;
    this.age        = 0;

    // Estadísticas (0-100)
    this.hunger     = 80;
    this.fun        = 80;
    this.health     = 100;
    this.hygiene    = 90;
    this.discipline = 80;
    this.energy     = 100;
    
    // Nuevo sistema de progreso
    this.friendship = 0;
    this.friendshipLevel = 1;
    this.won        = false;

    this.stage      = 'LARVA_1';
    this.alive      = true;
    this.sleeping   = false;
    this.isSick     = false;

    // Flags de alerta
    this.needsSleep      = false;
    this.needsDiscipline = false;

    this.currentSprite = 'larva_1';
    this.tempSprite    = null;

    this.hasPoop       = false;
    this.poopPositions = [];

    // 🎫 TICKET 1 — Sistema de economía
    this.coins = 0;

    // 🎫 TICKET 2 — Desbloqueables
    this.isPuppy = false;
    this.hasBeachBackground = false;
    this.hasSpaceBackground = false;
    this.currentBackground = 'fondo'; // 'fondo', 'beach_background', 'space_background'
  }


  // ────────────────────────────────────────────────────────────
  //  🎫 TICKET 1 — PASO 0: Calentamiento
  //
  //  Antes de modificar nada, practica LEER propiedades con this.
  //  Este método no cambia ningún dato — solo consulta el estado.
  //  Resultado esperado en consola: "Kira — Salud: 100"
  // ────────────────────────────────────────────────────────────

  obtenerEstado() {
    // TODO — Retorna un string con el nombre y la salud de esta mascota.
    //        Usa this.name y this.health para construirlo.
    return `${this.name} — Salud: ${this.health}`;
  }


  // ────────────────────────────────────────────────────────────
  //  🎫 TICKET 1 — PASO 1
  //
  //  Dar de comer. Cada TODO modifica una propiedad de ESTA
  //  mascota usando this. El patrón es siempre el mismo:
  //  this.propiedad = Math.min(máximo, this.propiedad + cantidad)
  // ────────────────────────────────────────────────────────────

  feed() {
    // Guardias de seguridad — ya están, no las toques
    if (!this.alive || this.sleeping || this.won) return 'sleeping';
    if (this.hunger >= 95) return 'full'; // Antispam

    // TODO 1 — Aumenta this.hunger en 30. No puede superar 100.
    //          Pista: this.hunger = Math.min(100, this.hunger + 30)
    this.hunger = Math.min(100, this.hunger + 30);

    // TODO 2 — Aumenta this.health en 5. No puede superar 100.
    this.health = Math.min(100, this.health + 5);

    // TODO 3 — La comida da experiencia. Llama al método this._addFriendship(20)
    //          ¡No olvides los paréntesis al llamar al método!
    this._addFriendship(20);

    // 🎫 TICKET 1 — Ganar monedas
    this.coins += 10;

    if (this.isSick && this.health > 60) this.isSick = false;
    this._resolveSprite();
    return 'fed'; 
  }


  // ────────────────────────────────────────────────────────────
  //  🎫 TICKET 1 — PASO 2
  //
  //  Jugar. Mismo patrón que feed(), pero ahora algunos valores
  //  BAJAN. Para bajar sin pasar de 0:
  //  this.propiedad = Math.max(0, this.propiedad - cantidad)
  // ────────────────────────────────────────────────────────────

  play() {
    if (!this.alive || this.sleeping || this.won) return 'sleeping';
    if (this.hunger < 15) return 'too_hungry';
    if (this.fun >= 95) return 'refuse'; 

    // TODO 1 — Aumenta this.fun en 30. No puede superar 100.
    this.fun = Math.min(100, this.fun + 30);

    // TODO 2 — Llama al método this._addFriendship(25)
    this._addFriendship(25);

    // TODO 3 — Disminuye this.hunger en 5. No puede bajar de 0.
    //          Pista: this.hunger = Math.max(0, this.hunger - 5)
    this.hunger = Math.max(0, this.hunger - 5);

    // TODO 4 — Disminuye this.energy en 8. No puede bajar de 0.
    this.energy = Math.max(0, this.energy - 8);

    // 🎫 TICKET 1 — Ganar monedas
    this.coins += 10;

    this._resolveSprite();
    return 'played';
  }


  // ────────────────────────────────────────────────────────────
  //  🎫 TICKET 1 — PASO 3
  //
  //  Limpiar. Aquí reseteas el estado del popo asignando
  //  directamente valores booleanos y arreglos vacíos.
  // ────────────────────────────────────────────────────────────

  clean() {
    if (!this.alive || this.won) return 'cleaned';
    if (!this.hasPoop && this.hygiene >= 95) return 'clean_already';

    // TODO 1 — Aumenta this.hygiene en 35. No puede superar 100.
    this.hygiene = Math.min(100, this.hygiene + 35);

    // TODO 2 — Pon this.hasPoop en false.
    this.hasPoop = false;

    // TODO 3 — Vacía el array de posiciones: this.poopPositions = []
    this.poopPositions = [];

    // TODO 4 — Llama al método this._addFriendship(15)
    this._addFriendship(15);

    // 🎫 TICKET 1 — Ganar monedas
    this.coins += 10;

    this._resolveSprite();
    return 'cleaned';
  }


  // ────────────────────────────────────────────────────────────
  //  🎫 TICKET 1 — PASO 4
  //
  //  Medicar.
  // ────────────────────────────────────────────────────────────

  medicate() {
    if (!this.alive || this.won) return 'medicated';
    if (!this.isSick) return 'healthy';

    // TODO 1 — Aumenta this.health en 35. No puede superar 100.
    this.health = Math.min(100, this.health + 35);

    // TODO 2 — Pon this.isSick en false.
    this.isSick = false;

    // TODO 3 — Llama al método this._addFriendship(15)
    this._addFriendship(15);

    this._resolveSprite();
    return 'medicated';
  }


  // ────────────────────────────────────────────────────────────
  //  🔥 TICKET 2 — PASO 5 — BONUS
  //
  //  Disciplinar. Ojo aquí, regañar tiene consecuencias. 
  //  Si lo regañas cuando no lo merece (disciplina alta),
  //  perderá puntos de amistad.
  // ────────────────────────────────────────────────────────────

  scold() {
    if (!this.alive || this.won) return 'disciplined';
    if (this.sleeping) return 'sleeping';
    
    // ✅ DADO: Verificamos si el regaño fue injusto
    const wasUnjust = this.discipline >= 90;

    // TODO 1 — Aumenta this.discipline en 35. No puede superar 100.
    this.discipline = Math.min(100, this.discipline + 35);

    // TODO 2 — Pon this.needsDiscipline en false.
    this.needsDiscipline = false;

    // TODO 3 — Si fue injusto (wasUnjust es true), réstale 10 a this.friendship.
    //          Si fue justo, réstale solo 2. (Usa Math.max para no bajar de 0).
    //          Pista: Puedes usar un if/else o un operador ternario.
    this.friendship = Math.max(0, this.friendship - (wasUnjust ? 10 : 2));

    this._resolveSprite();
    return wasUnjust ? 'not_needed' : 'disciplined';
  }


  // ────────────────────────────────────────────────────────────
  //  🔥 TICKET 2 — PASO 6 — BONUS
  //
  //  Dormir / Despertar. Usa el operador ! para invertir.
  // ────────────────────────────────────────────────────────────

  sleep() {
    if (!this.alive || this.won) return this.sleeping ? 'woke_up' : 'sleeping';
    if (!this.sleeping && this.energy >= 90) return 'not_sleepy';
    
    // TODO 1 — Invierte this.sleeping con el operador !
    //          Pista: this.sleeping = !this.sleeping
    this.sleeping = !this.sleeping;

    // TODO 2 — Si this.sleeping es true AHORA, pon this.needsSleep en false.
    if (this.sleeping) this.needsSleep = false;

    // ✅ DADO: Bono de dormir (solo lo damos una vez por ciclo)
    if (this.sleeping && !this.sleepBonusGiven && this.energy < 80) {
      this._addFriendship(10); 
      this.sleepBonusGiven = true;
    }

    this._resolveSprite();
    return this.sleeping ? 'sleeping' : 'woke_up';
  }


  // ════════════════════════════════════════════════════════════
  //  ✅ DADO — Lógica interna del juego. NO TOCAR.
  //  Puedes leerlo para entender el sistema de niveles, 
  //  pero no necesitas modificar nada de aquí hacia abajo.
  // ════════════════════════════════════════════════════════════

  // 🎫 TICKET 2 — Gastar monedas
  gastarMonedas(cantidad) {
    if (this.coins >= cantidad) {
      this.coins -= cantidad;
      return true;
    }
    return false;
  }

  tick() {
    if (!this.alive) return;
    this.age++;

    if (this.sleeping) {
      this.energy  = Math.min(100, this.energy  + 15);
      this.health  = Math.min(100, this.health  + 2);
      this.hunger  = Math.max(0,   this.hunger  - 1);
      if (this.energy >= 90) {
        this.sleeping   = false;
        this.needsSleep = false;
      }
      this._updateStage();
      this._resolveSprite();
      return; 
    }

    this.hunger     = Math.max(0, this.hunger     + DECAY.hunger);
    this.fun        = Math.max(0, this.fun        + DECAY.fun);
    this.hygiene    = Math.max(0, this.hygiene    + DECAY.hygiene);
    this.energy     = Math.max(0, this.energy     + DECAY.energy);
    this.discipline = Math.max(0, this.discipline + DECAY.discipline);

    if (this.energy >= 95) this.sleepBonusGiven = false;

    if (this.fun < 35 || this.hygiene < 35) {
      this.discipline = Math.max(0, this.discipline - 2);
    }

    if (this.hunger < 15) {
      this.health = Math.max(0, this.health - 3);
      this.isSick = true;
    }

    if (this.poopPositions.length < 3) {
      const prob = this.hygiene < 25 ? 0.18
                 : this.hygiene < 50 ? 0.08
                 : 0.04;
      if (Math.random() < prob) this._spawnPoop();
    }

    if (this.hasPoop) {
      this.hygiene = Math.max(0, this.hygiene - this.poopPositions.length);
    }

    if (this.poopPositions.length >= 3) {
      this.health = Math.max(0, this.health - 2);
      this.isSick = true;
    }

    if (this.energy < 20) this.needsSleep = true;
    else if (this.energy > 60) this.needsSleep = false;

    if (this.discipline < 20) this.needsDiscipline = true;
    else if (this.discipline > 50) this.needsDiscipline = false;

    if (this.health > 75 && this.isSick) this.isSick = false;

    if (
      this.hunger  > 50 &&
      this.fun     > 50 &&
      this.hygiene > 50 &&
      this.health  > 50 &&
      this.energy  > 35
    ) {
      this._addFriendship(5);
    }

    if (this.health <= 0) this.alive = false;

    this._updateStage();
    this._resolveSprite();
  }

  _addFriendship(amount) {
    if (!this.alive || this.won) return;
    this.friendship += amount;
    
    while (this.friendship >= 100) {
      this.friendship -= 100;
      this.friendshipLevel++;
      
      if (this.friendshipLevel >= 30) {
        this.friendshipLevel = 30;
        this.friendship = 100;
        this.won = true;
        break;
      }
    }
  }

  _spawnPoop() {
    this.poopPositions.push({
      x: 12 + Math.random() * 74,
      y: 40 + Math.random() * 32,
    });
    this.hasPoop = true;
  }

  _updateStage() {
    if      (this.friendshipLevel >= 10) this.stage = 'ADULT';
    else if (this.friendshipLevel >= 5)  this.stage = 'LARVA_2';
    else                                 this.stage = 'LARVA_1';
  }

  _resolveSprite() {
    if (!this.alive) { this.currentSprite = this.isPuppy ? 'dead_dog' : 'dead'; return; }

    if (this.stage !== 'ADULT') {
      this.currentSprite = this.stage === 'LARVA_2' ? 'larva_2' : 'larva_1';
      return;
    }

    // 🎫 TICKET 2 — Si es perrito, usa sprites con sufijo _dog
    const suffix = this.isPuppy ? '_dog' : '';

    if (this.tempSprite)        { this.currentSprite = `${this.tempSprite}${suffix}`; return; }
    if (this.sleeping)          { this.currentSprite = `sleepy${suffix}`; return; }
    if (this.health < 30)       { this.currentSprite = `sick${suffix}`; return; }
    if (this.fun < 50)          { this.currentSprite = `sad${suffix}`; return; }
    if (this.health < 50)       { this.currentSprite = `sad${suffix}`; return; }
    if (this.discipline < 30)   { this.currentSprite = `grumpy${suffix}`; return; }
    
    this.currentSprite = `idle${suffix}`;
  }

  toJSON() { return { ...this }; }

  static fromJSON(data) {
    const p = new Pet(data.name);
    Object.assign(p, data);
    p.tempSprite = null;
    // 🎫 TICKET 2 — Restaurar estado de la tienda
    p.coins = data.coins || 0;
    p.isPuppy = data.isPuppy || false;
    p.hasBeachBackground = data.hasBeachBackground || false;
    p.hasSpaceBackground = data.hasSpaceBackground || false;
    p.currentBackground = data.currentBackground || 'fondo';
    return p;
  }
}