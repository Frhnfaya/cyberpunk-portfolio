/* ================================
   Cyberpunk Networking Page Logic
   Author: Farhan Moulana
   ================================ */

document.addEventListener("DOMContentLoaded", () => {
    initCardGlitch();
    initDownloadEffect();
});

/* -------------------------------
   1. Subtle Glitch Effect (Hover)
-------------------------------- */
function initCardGlitch() {
    const cards = document.querySelectorAll(".project-card");

    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.classList.add("glitch-active");

            // Remove glitch after short burst
            setTimeout(() => {
                card.classList.remove("glitch-active");
            }, 300);
        });
    });
}

/* -------------------------------
   2. Download Button Feedback
-------------------------------- */
function initDownloadEffect() {
    const buttons = document.querySelectorAll(".download-btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            btn.classList.add("downloading");

            btn.textContent = "Preparing Download...";

            setTimeout(() => {
                btn.textContent = "⬇ Download Started";
                btn.classList.remove("downloading");
            }, 1200);
        });
    });
}

/* -------------------------------
   3. Utility (Future Expansion)
-------------------------------- */
// Reserved:
// - access control
// - analytics
// - modal previews
// - locked downloads
