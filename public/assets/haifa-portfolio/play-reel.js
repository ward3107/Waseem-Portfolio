const reel = document.querySelector('.haifa-reel');
const player = reel?.querySelector('video');
const playButton = reel?.querySelector('.haifa-play');
if (player && playButton) {
  playButton.hidden = false;
  playButton.addEventListener('click', async () => {
    player.controls = true;
    playButton.hidden = true;
    player.focus();
    try {
      await player.play();
    } catch {
      // Retain the native controls so the viewer can retry from the player.
    }
  });
}
