#!/bin/sh
# Makes the PNG icon sizes from icons/icon.svg. Needs rsvg-convert. Run after `npm run build` if the icon changes.
for s in 180 192 512 1024; do rsvg-convert -w $s -h $s icons/icon.svg -o icons/icon-$s.png; done
