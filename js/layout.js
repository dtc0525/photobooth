document.querySelectorAll(".layout-card").forEach(card => {
  card.addEventListener("click", () => {
    const layout = card.dataset.layout;
    localStorage.setItem("selectedLayout", layout);
    window.location.href = "editor.html";
  });
});
