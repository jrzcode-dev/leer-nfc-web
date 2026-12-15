# Leer NFC desde una página web

Lee y graba stickers NFC desde el celular, **sin instalar ninguna aplicación**.
Funciona en **Chrome para Android** con [Web NFC](https://developer.mozilla.org/docs/Web/API/Web_NFC_API).

🔗 **Demo:** https://jrzcode-dev.github.io/leer-nfc-web/
🖥️ **Simulador (compu):** https://jrzcode-dev.github.io/leer-nfc-web/?sim
📺 **Tutorial:** [JRZCODE en YouTube](https://www.youtube.com/@jrzcode)

## Cómo usarlo

1. Abre la demo en **Chrome desde tu Android** (con el NFC encendido).
2. Toca **Empezar a leer** y acepta el permiso.
3. Acerca un sticker a la parte de atrás del celular.

> ⚠️ No funciona en iPhone ni en Firefox. Necesitas **HTTPS** y un sticker **NTAG213/215**.

## Cómo funciona

```mermaid
flowchart LR
    A[🏷️ Sticker NFC] -->|toque| B[📱 Android]
    B --> C[🌐 Chrome]
    C --> D[⚙️ nfc.js<br/>NDEFReader]
    D --> E[📋 Número de serie<br/>+ contenido]
```

```mermaid
sequenceDiagram
    actor U as Tú
    participant P as Página
    participant C as Chrome
    participant S as Sticker
    U->>P: Toca "Empezar a leer"
    P->>C: lector.scan()
    C-->>U: ¿Permitir NFC?
    U->>C: Permitir
    S->>C: Acercas el sticker
    C->>P: onreading(serialNumber, message)
    P-->>U: Muestra la lectura
```

Lo esencial en código:

```js
const lector = new NDEFReader();
await lector.scan();                          // dentro de un clic
lector.onreading = (e) => console.log(e.serialNumber);

await new NDEFReader().write("Hola JRZCODE"); // grabar texto
```

Todo lo demás está en [`nfc.js`](nfc.js), comentado paso a paso.

## Publica tu propia copia

```mermaid
flowchart LR
    F[Fork] --> S[Settings] --> P[Pages] --> M[Rama main] --> G[Guardar] --> L[🔒 Tu página con HTTPS]
```

Queda en `https://TU-USUARIO.github.io/leer-nfc-web/`.

---

👋 **¡Gracias por pasar!** Soy Juan Zamora. Si este código te sirvió, deja una ⭐, cuéntame en los comentarios del video qué construiste y suscríbete a [JRZCODE](https://www.youtube.com/@jrzcode) para el siguiente paso: conectar las lecturas a una API y a una base de datos.

Licencia MIT
