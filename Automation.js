const audio = document.getElementById('hover-audio');
const links = document.querySelectorAll('.my-link-class');

links.forEach(link => {
  link.addEventListener('mouseenter', () => {
    audio.currentTime = 0;
    audio.play().catch(error => {
      console.log("Audio play prevented:", error);
    });
  });
});