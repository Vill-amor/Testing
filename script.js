const BG-music = document.getElementById("bg-music");

if (BG-music) {
    BG-music.volume = 1.0;

    BG-music.play().catch(() => {
        const startOnInteraction = () => {
            BG-music.play().catch(() => {});
            document.removeEventListener("click", startOnInteraction);
            document.removeEventListener("touchstart", startOnInteraction);
        };

        document.addEventListener("click", startOnInteraction, { once: true });
        document.addEventListener("touchstart", startOnInteraction, { once: true });
    });
}