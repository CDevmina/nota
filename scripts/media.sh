#!/usr/bin/env bash
# Cuts the stock clips listed in src/lib/media.json into the numbered WebP
# frames the page scrolls through, plus a 1080-wide copy of each for phones.
#
# Needs curl, jq, ffmpeg and cwebp. Runs in CI (.github/workflows/media.yml),
# and works the same locally: `bash scripts/media.sh`.
set -euo pipefail

root=$(cd "$(dirname "$0")/.." && pwd)
manifest="$root/src/lib/media.json"
shots="$root/public/shots"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

# Grade every clip the same way so footage from different shoots sits together
# on the black page: most of the colour out, a touch darker.
look="eq=saturation=0.3:contrast=1.05:brightness=-0.03"

# Start from an empty folder so frames from clips no longer listed don't linger.
rm -rf "$shots"
mkdir -p "$shots"

fetch() {
  local id=$1 url=$2 out="$work/$1.mp4"
  [[ -s $out ]] && return 0
  echo "Downloading $id"
  if ! curl -fsSL --retry 3 -o "$out" "$url"; then
    echo "  listed file failed, trying the Pexels download link"
    curl -fsSL --retry 3 -o "$out" "https://www.pexels.com/download/video/$id/"
  fi
}

fill() {
  echo "scale=$1:$2:force_original_aspect_ratio=increase:flags=lanczos,crop=$1:$2"
}

jq -c '.clips[]' "$manifest" | while read -r clip; do
  name=$(jq -r .name <<<"$clip")
  id=$(jq -r .pexels <<<"$clip")
  frames=$(jq -r .frames <<<"$clip")
  length=$(jq -r .length <<<"$clip")
  width=$(jq -r .width <<<"$clip")
  height=$(jq -r .height <<<"$clip")
  fetch "$id" "$(jq -r .url <<<"$clip")"

  echo "Cutting $name"
  tmp="$work/frames/$name"
  mkdir -p "$tmp"
  ffmpeg -nostdin -v error -y -ss "$(jq -r .start <<<"$clip")" -t "$length" -i "$work/$id.mp4" \
    -vf "fps=$frames/$length,$(fill "$width" "$height"),$look" \
    -frames:v "$frames" -start_number 0 "$tmp/%02d.png"

  got=$(find "$tmp" -name '*.png' | wc -l)
  if [[ $got -ne $frames ]]; then
    echo "$name: wanted $frames frames, got $got" >&2
    exit 1
  fi

  out="$shots/$name"
  mkdir -p "$out/sm"
  for png in "$tmp"/*.png; do
    n=$(basename "$png" .png)
    cwebp -quiet -q 72 "$png" -o "$out/$n.webp"
    cwebp -quiet -q 72 -resize 1080 0 "$png" -o "$out/sm/$n.webp"
  done
done

jq -c '.stills[]' "$manifest" | while read -r still; do
  name=$(jq -r .name <<<"$still")
  id=$(jq -r .pexels <<<"$still")
  fetch "$id" "$(jq -r .url <<<"$still")"

  echo "Grabbing $name"
  ffmpeg -nostdin -v error -y -ss "$(jq -r .at <<<"$still")" -i "$work/$id.mp4" \
    -vf "$(fill "$(jq -r .width <<<"$still")" "$(jq -r .height <<<"$still")"),$look" \
    -frames:v 1 "$work/$name.png"
  out=$(jq -r '.out // empty' <<<"$still")
  if [ -n "$out" ]; then
    # A file somewhere else, like the share image, kept as a JPEG.
    ffmpeg -nostdin -v error -y -i "$work/$name.png" -q:v 3 "$root/$out"
  else
    cwebp -quiet -q 80 "$work/$name.png" -o "$shots/$name.webp"
  fi
done

du -sh "$shots"
