# Leer NFC desde una página web

Una página web que lee stickers NFC desde el celular, **sin instalar ninguna aplicación**.
Usa [Web NFC](https://developer.mozilla.org/docs/Web/API/Web_NFC_API) y funciona en **Chrome para Android**.

🔗 **Demo:** https://jrzcode-dev.github.io/leer-nfc-web/ (ábrela en Chrome desde tu Android)  
🖥️ **Simulador para la compu:** https://jrzcode-dev.github.io/leer-nfc-web/?sim  
📺 **Tutorial en YouTube:** _(próximamente en [JRZCODE](https://www.youtube.com/@jrzcode))_

## Qué necesitas
- Un celular **Android con NFC** y **Chrome**.
- Un sticker o tarjeta NFC (los **NTAG213/215** funcionan muy bien).
- Que la página esté en **HTTPS**. GitHub Pages te lo da gratis.

> ⚠️ No funciona en iPhone: Safari no permite leer NFC desde una página web.

## Probarlo
1. Abre la demo desde Chrome en tu Android.
2. Toca **Empezar a leer** y acepta el permiso.
3. Acerca un sticker a la parte de atrás del celular.

En la computadora puedes ver cómo se ve con el simulador: `index.html?sim`.

## Cómo funciona (lo esencial)
```js
const lector = new NDEFReader();
await lector.scan();                  // tiene que ir dentro de un clic del usuario
lector.onreading = (evento) => {
  console.log(evento.serialNumber);   // número de serie del sticker
};
```
Y para grabar un texto en el sticker:
```js
await new NDEFReader().write("Hola JRZCODE"); // espera a que acerques un sticker
```

El resto del código está en [`nfc.js`](nfc.js), comentado paso a paso.

## Publicarlo con GitHub Pages
1. Haz un fork de este repositorio.
2. En tu fork entra a **Settings → Pages**, elige la rama `main` y guarda.
3. En un minuto tendrás tu página en `https://TU-USUARIO.github.io/leer-nfc-web/`.

## Licencia
MIT
