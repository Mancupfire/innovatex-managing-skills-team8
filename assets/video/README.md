# Opening video

In use: `opening-web.mp4` (the team's 27-second opening skit, H.264 video + AAC audio, 1440×1080) and the poster `opening-poster.jpg`.
They are set on the `id="opening-video"` section in `deck/index.html`:

    data-video-src="../assets/video/opening-web.mp4"
    data-video-poster="../assets/video/opening-poster.jpg"

From Welcome ("Join the meeting" or →), the next slide plays a 10-second "joining the meeting" animation (length: `INTRO_MS` in `deck/deck.js`), then this video with sound, then opens slide 01 when the video ends.

The original upload `opening.mp4` (HEVC) is not committed (see `.gitignore`); browsers play the H.264 copy.

To replace it, use an MP4 with **H.264** video and AAC audio (HEVC/H.265 files do not play in every browser), keep it well under 100 MB, and update `data-video-src`.
The web copy was converted from the original phone recording (HEVC) with:

    ffmpeg -i opening.mp4 -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -c:a copy -movflags +faststart opening-web.mp4
