// Gallery pop-up: click a picture to see it large over a dimmed page.
// Click anywhere, or press Esc, to close it. Works for every picture in
// the gallery automatically; nothing to change when you add new ones.

const viewer = document.createElement("dialog");
viewer.className = "viewer";
viewer.tabIndex = -1;  // lets the pop-up itself take focus, not the credit link
viewer.innerHTML = '<img alt=""><p class="viewer-caption"></p>';
document.body.append(viewer);

const bigImage = viewer.querySelector("img");
const caption = viewer.querySelector(".viewer-caption");

for (const item of document.querySelectorAll(".gallery-item")) {
  const img = item.querySelector("img");
  img.addEventListener("click", () => {
    bigImage.src = img.src;
    bigImage.alt = img.alt;
    // Show the same credit line ("via @...") under the big picture.
    const credit = item.querySelector("figcaption");
    caption.innerHTML = credit ? credit.innerHTML : "";
    viewer.showModal();
    viewer.focus();
  });
}

// Click anywhere except the credit link to close.
viewer.addEventListener("click", (event) => {
  if (!event.target.closest("a")) viewer.close();
});
