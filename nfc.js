// Leer stickers NFC desde una página web con Web NFC.
// Funciona en Chrome para Android, con la página servida por HTTPS (o localhost).

const estado = document.getElementById("estado");
const lista = document.getElementById("lecturas");
const botonEscanear = document.getElementById("escanear");
const botonSimular = document.getElementById("simular");

// 1. ¿El navegador soporta Web NFC?
const soportaNFC = "NDEFReader" in window;
const modoSimulador = new URLSearchParams(location.search).has("sim");

if (!soportaNFC && !modoSimulador) {
  document.getElementById("grabar").disabled = true;
  estado.textContent = "Este navegador no puede leer NFC. Usa Chrome en un celular Android.";
  botonEscanear.disabled = true;
}

// 2. Empezar a escuchar (tiene que ser dentro de un clic)
botonEscanear.addEventListener("click", async () => {
  if (modoSimulador) {
    botonSimular.hidden = false;
    estado.textContent = "Modo simulador: toca «Simular un toque».";
    return;
  }
  try {
    const lector = new NDEFReader();
    await lector.scan(); // aquí Chrome pide permiso la primera vez

    estado.textContent = "Listo. Acerca un sticker NFC…";
    botonEscanear.disabled = true;

    // 3. Cada vez que se acerca un sticker
    lector.onreading = (evento) => {
      mostrarLectura(evento.serialNumber, leerContenido(evento.message));
    };
    lector.onreadingerror = () => {
      estado.textContent = "Se detectó un sticker pero no se pudo leer. Prueba otra vez.";
    };
  } catch (error) {
    estado.textContent = explicarError(error);
  }
});

// Extra: escribir un texto en el sticker (también dentro de un clic)
document.getElementById("grabar").addEventListener("click", async () => {
  const texto = document.getElementById("texto").value.trim();
  if (!texto) return;
  if (modoSimulador) {
    estado.textContent = `✍️ Texto grabado: «${texto}» (simulación)`;
    return;
  }
  try {
    estado.textContent = "Acerca el sticker para grabar…";
    await new NDEFReader().write(texto); // espera a que acerques un sticker
    estado.textContent = `✍️ Texto grabado: «${texto}»`;
  } catch (error) {
    estado.textContent = explicarError(error);
  }
});

// 4. El contenido grabado en el sticker (texto o enlace), si tiene
function leerContenido(mensaje) {
  return mensaje.records.map((registro) => {
    if (registro.recordType === "text") {
      return new TextDecoder(registro.encoding).decode(registro.data);
    }
    if (registro.recordType === "url") {
      return new TextDecoder().decode(registro.data);
    }
    return `(${registro.recordType})`;
  });
}

function mostrarLectura(serie, contenido) {
  const hora = new Date().toLocaleString("es", {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  const item = document.createElement("li");
  item.innerHTML = `
    <span class="hora">${hora}</span>
    <code>${serie || "sin número de serie"}</code>
    <small>${contenido.length ? contenido.join(" · ") : "sticker sin datos"}</small>`;
  lista.prepend(item);
  estado.textContent = "✅ Sticker leído";
  navigator.vibrate?.(150);
}

function explicarError(error) {
  if (error.name === "NotAllowedError") return "Sin permiso para usar NFC. Actívalo en los permisos del sitio.";
  if (error.name === "NotSupportedError") return "Este celular no tiene NFC o está apagado. Actívalo en Ajustes.";
  return `Error: ${error.message}`;
}

// Simulador para probar en la computadora: index.html?sim
botonSimular.addEventListener("click", () => {
  const serie = Array.from({ length: 7 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0")).join(":");
  mostrarLectura(serie, ["Hola JRZCODE"]);
});
