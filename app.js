document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  const form = document.getElementById("informes-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value.trim();
      const grado = document.getElementById("grado").value;
      const fecha = document.getElementById("fecha").value;
      const notas = document.getElementById("notas").value.trim();

      const msg = [
        "Hola, me gustaría solicitar informes o agendar una visita en *Colegio Santee A.C.* (Villa Florida, Mexicali).",
        `• *Padre/Madre o Tutor:* ${nombre}`,
        `• *Nivel / grado de interés:* ${grado}`,
        fecha ? `• *Fecha preferida:* ${fecha}` : "",
        notas ? `• *Comentarios:* ${notas}` : ""
      ].filter(Boolean).join("\n");

      window.open(`https://wa.me/526865624446?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }
});
