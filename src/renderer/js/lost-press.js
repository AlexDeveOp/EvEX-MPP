// Huella de un fallo de Chromium en Windows en las ventanas siempre encima sin foco (la mini ventana y las burbujas),
// tras apagarse los monitores o volver de suspensión (ver src/main/mini-heal.js): llega el «soltar» del botón
// izquierdo (pointerup) sin su «pulsar» (pointerdown), así que nunca hay «click». Se avisa con onLost(evento) a cada
// «soltar» huérfano: el apagado de los monitores no deja ningún evento en la app, así que ese clic es la única señal.
// - Mini ventana: se recrea (el proceso principal limita las recreaciones seguidas).
// - Burbujas: el «soltar» huérfano cuenta como el clic (cerrar con la ✕ o abrir el aviso) (#139).
// Un «soltar» huérfano sin fallo (pulsar fuera y soltar encima) es raro y solo cuesta una recreación o un clic.
export function createLostPressDetector(onLost) {
  let down = false;
  return {
    down(e) {
      if (e.button === 0) down = true;
    },
    up(e) {
      if (e.button !== 0) return;
      if (!down) onLost(e);
      down = false;
    },
  };
}
