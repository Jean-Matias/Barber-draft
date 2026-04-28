const styles = [
  {
    title: "Low taper fade",
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Textured crop",
    image:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Beard sculpt",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85",
  },
];

const card = document.querySelector("[data-cut-card]");
const title = document.querySelector("[data-cut-title]");
const image = card?.querySelector("img");
const styleButtons = [...document.querySelectorAll("[data-style]")];
let activeStyle = 0;

function setStyle(index) {
  if (!card || !title || !image) return;

  activeStyle = index;
  card.classList.add("swap");

  window.setTimeout(() => {
    title.textContent = styles[index].title;
    image.src = styles[index].image;
    image.alt = `${styles[index].title} haircut example`;

    styleButtons.forEach((button, buttonIndex) => {
      button.classList.toggle("active", buttonIndex === index);
    });

    card.classList.remove("swap");
  }, 260);
}

styleButtons.forEach((button, index) => {
  button.addEventListener("click", () => setStyle(index));
});

window.setInterval(() => {
  setStyle((activeStyle + 1) % styles.length);
}, 5200);

const serviceSelect = document.querySelector("#serviceSelect");
const bookingTotal = document.querySelector("#bookingTotal");

serviceSelect?.addEventListener("change", (event) => {
  bookingTotal.textContent = `$${event.target.value}`;
});
