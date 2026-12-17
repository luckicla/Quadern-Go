#!/usr/bin/env bash
# Genera el APK y el script para iPhone en descargas/
#   BUILD_TOOLS   carpeta build-tools/34.x del SDK de Android
#   ANDROID_JAR   platforms/android-34/android.jar
#   KEYSTORE y KEYSTORE_PASS   firma (no están en el repo)
set -euo pipefail
cd "$(dirname "$0")"
: "${BUILD_TOOLS:?}" "${ANDROID_JAR:?}" "${KEYSTORE:?}" "${KEYSTORE_PASS:?}"
export KEYSTORE_PASS

version=$(sed -n 's/.*versionName="\([^"]*\)".*/\1/p' app/AndroidManifest.xml)
rm -rf build && mkdir -p build/{gen,classes,dex} descargas

"$BUILD_TOOLS/aapt2" compile --dir app/res -o build/res.zip
"$BUILD_TOOLS/aapt2" link -I "$ANDROID_JAR" --manifest app/AndroidManifest.xml \
  -A app/assets --java build/gen -o build/base.apk build/res.zip
javac -nowarn --release 11 -cp "$ANDROID_JAR" -d build/classes $(find app/java build/gen -name '*.java')
"$BUILD_TOOLS/d8" --release --min-api 26 --lib "$ANDROID_JAR" --output build/dex $(find build/classes -name '*.class')
(cd build/dex && zip -q ../base.apk classes.dex)
"$BUILD_TOOLS/zipalign" -f 4 build/base.apk build/aligned.apk
"$BUILD_TOOLS/apksigner" sign --ks "$KEYSTORE" --ks-pass env:KEYSTORE_PASS \
  --out descargas/quadern-go.apk build/aligned.apk
rm -f descargas/*.idsig

python3 - "$version" <<'PY'
import json, sys
js = open('app/assets/quadern.js', encoding='utf-8').read()
css = open('app/assets/quadern.css', encoding='utf-8').read()
head = f"""// ==UserScript==
// @name         Quadern Go
// @description  qBid adaptat al mòbil. Script no oficial.
// @version      {sys.argv[1]}
// @match        https://www.empresaiformacio.org/sBid/*
// @run-at       document-end
// @inject-into  page
// @grant        none
// @noframes
// ==/UserScript==

"""
with open('descargas/quadern-go.user.js', 'w', encoding='utf-8') as f:
    f.write(head + js.replace('__CSS__', json.dumps(css, ensure_ascii=False)))
PY
code=$(sed -n 's/.*versionCode="\([^"]*\)".*/\1/p' app/AndroidManifest.xml)
hash=$(sha256sum descargas/quadern-go.apk | cut -d' ' -f1)
printf '{\n  "versionCode": %s,\n  "versionName": "%s",\n  "sha256": "%s"\n}\n' "$code" "$version" "$hash" > descargas/version.json
(cd descargas && sha256sum quadern-go.apk quadern-go.user.js > SHA256SUMS)
ls -l descargas
