const header = document.querySelector("[data-header]");
const form = document.querySelector("[data-booking-form]");
const note = document.querySelector("[data-form-note]");
const spaceCarousel = document.querySelector("[data-space-carousel]");

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

if (spaceCarousel) {
  const track = spaceCarousel.querySelector("[data-space-track]");
  const controls = [...spaceCarousel.querySelectorAll("[data-space-index]")];

  const setActiveSpace = (index) => {
    track.style.setProperty("--space-index", index);

    controls.forEach((control, controlIndex) => {
      const isActive = controlIndex === index;
      control.classList.toggle("is-active", isActive);
      control.setAttribute("aria-selected", String(isActive));
    });
  };

  controls.forEach((control) => {
    control.addEventListener("click", () => {
      setActiveSpace(Number(control.dataset.spaceIndex));
    });
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get("name") || "您";
  note.textContent = `${name}，预约信息已收到。我们会尽快电话确认具体时段。`;
  form.reset();
});
