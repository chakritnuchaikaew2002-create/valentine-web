let opened = false;

window.addEventListener("scroll", () => {
  if (window.scrollY > 80 && !opened) {
    opened = true;
    document.body.classList.add("open");
  }
});