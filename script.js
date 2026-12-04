const bgMusic = document.getElementById("BG-music");

if (bgMusic) {
    bgMusic.volume = 1.0;

    bgMusic.play().catch(() => {
        const startOnInteraction = () => {
            bgMusic.play().catch(() => {});
            document.removeEventListener("click", startOnInteraction);
            document.removeEventListener("touchstart", startOnInteraction);
        };

        document.addEventListener("click", startOnInteraction, { once: true });
        document.addEventListener("touchstart", startOnInteraction, { once: true });
    });
}