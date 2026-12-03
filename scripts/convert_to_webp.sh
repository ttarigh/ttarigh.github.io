#!/usr/bin/env bash
# convert_to_webp.sh — optimizes media under public/images (or a target directory):
#   - Converts JPG/JPEG/PNG -> compressed WebP (max 1800px)
#   - Converts GIF -> faststart H.264 MP4 (max 960px, loops cleanly in <video>)
# Usage: ./scripts/convert_to_webp.sh [target_directory]

set -euo pipefail

TARGET_DIR="${1:-public/images}"

if [ ! -d "$TARGET_DIR" ]; then
  echo "Error: $TARGET_DIR is not a directory" >&2
  exit 1
fi

img_count=0
while IFS= read -r -d '' img; do
  webp="${img%.*}.webp"
  echo "Converting $img -> $webp"
  ffmpeg -y -v error -i "$img" \
    -vf "scale='if(gte(iw,ih),min(1800,iw),-2)':'if(gt(ih,iw),min(1800,ih),-2)':flags=lanczos" \
    -c:v libwebp -quality 84 -compression_level 6 "$webp"
  ((img_count++))
done < <(find "$TARGET_DIR" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) -print0)

gif_count=0
while IFS= read -r -d '' gif; do
  mp4="${gif%.*}.mp4"
  echo "Converting $gif -> $mp4"
  ffmpeg -y -v error -i "$gif" \
    -movflags +faststart -pix_fmt yuv420p \
    -vf "scale='min(960,iw)':-2:flags=lanczos,scale=trunc(iw/2)*2:trunc(ih/2)*2,hqdn3d=1.5:1.5:4:4" \
    -c:v libx264 -preset slow -crf 26 -an "$mp4"
  ((gif_count++))
done < <(find "$TARGET_DIR" -type f -iname '*.gif' -print0)

echo "Optimized $img_count image(s) -> WebP and $gif_count GIF(s) -> MP4 in $TARGET_DIR."
