# Opening video

Put the team's opening video here, for example `opening.mp4` (H.264 + AAC), and optionally a 1600×900 poster image `opening-poster.jpg`.

Then, in `deck/index.html`, on the `id="opening-video"` section set:

    data-video-src="../assets/video/opening.mp4"
    data-video-poster="../assets/video/opening-poster.jpg"

The slide (after Welcome) plays a 10-second "joining the call" animation, then this video with sound, then moves on to slide 01 when it ends. Until `data-video-src` is set, it moves on right after the animation. See the main README, "Deck maintenance".
