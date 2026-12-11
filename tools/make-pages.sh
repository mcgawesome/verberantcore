#!/bin/sh
# Copies index.html into about/ and how-we-help/ so each panel has a real address
# on GitHub Pages (direct visits and refreshes work). Run after editing index.html.
set -e
cd "$(dirname "$0")/.."
make_page () {
  id="$1"; title="$2"
  mkdir -p "$id"
  sed -e "s|<html lang=\"en\" data-panel=\"home\">|<html lang=\"en\" data-panel=\"$id\">|" \
      -e "s|<meta charset=\"utf-8\">|<meta charset=\"utf-8\">\n  <base href=\"../\">|" \
      -e "s|<title>Verberant Core</title>|<title>$title</title>|" \
      index.html > "$id/index.html"
  echo "wrote $id/index.html"
}
make_page about "About · Verberant Core"
make_page how-we-help "How we help · Verberant Core"
make_page contact "Contact · Verberant Core"
