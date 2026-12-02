const portrait = document.querySelector("[data-portrait-flip]");

if (portrait) {
  const caption = document.getElementById(portrait.getAttribute("aria-describedby"));
  const frontCaption = caption.textContent;
  const back = portrait.querySelector(".portrait-back");
  let pinned = false;

  const showBack = (visible) => {
    portrait.setAttribute("aria-pressed", String(visible));
    caption.textContent = visible ? "Florence, Italy, 2025" : frontCaption;
  };

  const enableFlip = () => {
    if (back.naturalWidth) portrait.disabled = false;
  };
  back.addEventListener("load", enableFlip, { once: true });
  enableFlip();

  portrait.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && !portrait.disabled) showBack(true);
  });
  portrait.addEventListener("pointerleave", () => showBack(pinned));
  portrait.addEventListener("click", () => {
    pinned = portrait.getAttribute("aria-pressed") !== "true";
    showBack(pinned);
  });
}
