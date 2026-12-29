#!/bin/sh
# Arma los paquetes para las tiendas: sin-scroll-firefox.zip y sin-scroll-chrome.zip
set -e
cd "$(dirname "$0")"
archivos="manifest.json icono.png sin-scroll.user.js"
rm -f sin-scroll-firefox.zip sin-scroll-chrome.zip
zip -qX sin-scroll-chrome.zip $archivos
# En Firefox, con la versión 2 los permisos quedan fijos; con la 3 se pueden apagar por accidente.
tmp=$(mktemp -d)
cp $archivos "$tmp"
sed 's/"manifest_version": 3/"manifest_version": 2/' manifest.json > "$tmp/manifest.json"
(cd "$tmp" && zip -qX sin-scroll-firefox.zip $archivos)
mv "$tmp/sin-scroll-firefox.zip" .
rm -r "$tmp"
