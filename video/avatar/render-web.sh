#!/bin/sh
# Re-render the avatar and rebuild the files the site uses (needs FFmpeg).
set -e
cd "$(dirname "$0")"
npx --yes hyperframes@0.10.84 render --format mov --output renders/avatar-loop.mov
P=../../public
# Chrome / Firefox: VP9 with alpha
ffmpeg -v error -y -i renders/avatar-loop.mov -vf scale=640:640:flags=lanczos \
  -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 32 -row-mt 1 -auto-alt-ref 0 -an $P/avatar-loop.webm
# Safari: HEVC with alpha in a .mov
ffmpeg -v error -y -i renders/avatar-loop.mov -vf scale=640:640:flags=lanczos \
  -c:v hevc_videotoolbox -allow_sw 1 -alpha_quality 0.8 -b:v 1500k -tag:v hvc1 -an -movflags +faststart $P/avatar-loop-hevc.mov
# Still frame for reduced motion and before the video loads
ffmpeg -v error -y -i renders/avatar-loop.mov -frames:v 1 -vf scale=640:640:flags=lanczos $P/avatar-poster.png
echo "Updated avatar-loop.webm, avatar-loop-hevc.mov and avatar-poster.png in public/"
