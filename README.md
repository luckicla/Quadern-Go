# Quadern Go

qBid adaptado al móvil. La app abre la web real (`empresaiformacio.org`) y le cambia el diseño para que se pueda usar en pantalla pequeña.

**No es una app oficial.** No tiene relación con el Consell General de Cambres, la Generalitat ni el Gobierno.

[![Descargar para Android](web/descargar.svg)](https://github.com/luckicla/Quadern-Go/raw/main/descargas/quadern-go.apk)

- Web y descargas: https://luckicla.github.io/Quadern-Go/
- Android 8 o superior: `descargas/quadern-go.apk`
- iPhone: icono en la pantalla de inicio, desde https://luckicla.github.io/Quadern-Go/iphone/. El diseño nuevo es opcional y va con `descargas/quadern-go.user.js` y la extensión [Userscripts](https://apps.apple.com/app/userscripts/id1463298887)

## Qué hay aquí

| Carpeta | Contenido |
| --- | --- |
| `app/java` | La app de Android: un WebView que solo abre qBid |
| `app/assets` | El script y los estilos que se aplican a la página |
| `index.html`, `iphone/`, `web/` | La página de descarga y la del icono para iPhone |
| `descargas/` | APK, script para iPhone y sus SHA-256 |

## Compilar

Hace falta el SDK de Android 34, un JDK 17 o superior y Python 3.

```sh
export BUILD_TOOLS=~/Android/Sdk/build-tools/34.0.0
export ANDROID_JAR=~/Android/Sdk/platforms/android-34/android.jar
export KEYSTORE=quadern-go.jks KEYSTORE_PASS=...
./build.sh
```

## Actualizaciones

La app consulta `descargas/version.json` al abrirse. Para publicar una versión:

1. Sube `versionCode` y `versionName` en `app/AndroidManifest.xml`.
2. Ejecuta `./build.sh` con la misma clave de firma de siempre.
3. Sube los cambios a `main`.

## Al guardar

Después de pulsar Emmagatzemar, el script espera la respuesta de qBid. Si va bien, vuelve a la agenda. Si hay un error, o las horas no coinciden con las que habías puesto, se queda en el día.
