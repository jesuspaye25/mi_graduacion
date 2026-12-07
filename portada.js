
/* ==========================================
   PORTADA DE GRADUACIÓN
   JESÚS B. PAYE JUAREZ
   GRADUACIÓN 2026
========================================== */


/* ==========================================
   1. INICIALIZAR PORTADA
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const openButton = document.getElementById("openInvitation");

  // Verificar que exista el botón
  if (!openButton) {
    console.error("No se encontró el botón de apertura.");
    return;
  }


  /* ========================================
     2. ABRIR INVITACIÓN
  ======================================== */

  openButton.addEventListener("click", () => {

    // Evitar pulsaciones repetidas
    if (openButton.disabled) return;

    openButton.disabled = true;

    // Enviar mensaje al documento principal
    window.parent.postMessage(
      {
        type: "OPEN_GRADUATION_INVITATION"
      },
      window.location.origin
    );

    // Habilitar nuevamente el sobre
    // para permitir abrirlo al regresar
    setTimeout(() => {

      openButton.disabled = false;

    }, 700);

  });


  /* ========================================
     3. RECUPERAR BOTÓN AL VOLVER
  ======================================== */

  window.addEventListener("pageshow", () => {

    openButton.disabled = false;

  });


  /* ========================================
     4. RESTABLECER SI SE RECARGA LA PORTADA
  ======================================== */

  window.addEventListener("focus", () => {

    openButton.disabled = false;

  });

});
