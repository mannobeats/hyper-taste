#!/usr/bin/env bash
# The "before" page of the pair is the starting point, with the stylesheet and script it links to.
pairs="$(dirname "$0")/../../../docs/ui-director/pairs"
sed -E 's#"\.\./(tokens\.css|pair\.js)"#"\1"#' "$pairs/11-destructive/before.html" > page.html
cp "$pairs/tokens.css" "$pairs/pair.js" .
