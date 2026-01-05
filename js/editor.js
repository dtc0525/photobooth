// Elements
const strip = document.getElementById("strip");
const upload = document.getElementById("upload");
const filterBtn = document.getElementById("filterBtn");
const tray = document.getElementById("imageTray");
const resetBtn = document.getElementById("resetBtn");
const exportBtn = document.getElementById("exportBtn");

// Get layout from localStorage or default
const layout = parseInt(localStorage.getItem("selectedLayout")) || 3;
strip.innerHTML = "";

// Create frames in photostrip
for (let i = 0; i < layout; i++) {
    const frame = document.createElement("div");
    frame.className = "photo-frame";

    // Allow drop
    frame.addEventListener("dragover", e => e.preventDefault());
    frame.addEventListener("drop", () => {
        if (!draggedImg) return;
        frame.innerHTML = "";
        frame.appendChild(draggedImg.cloneNode(true));
    });

    strip.appendChild(frame);
}

// Dragging logic
let draggedImg = null;

// Upload images
upload.addEventListener("change", () => {
    tray.innerHTML = `<p class="tray-label">Uploaded Photos</p>`;

    [...upload.files].forEach(file => {
        const reader = new FileReader();
        reader.onload = () => {
            const img = document.createElement("img");
            img.src = reader.result;
            img.draggable = true;
            img.className = "tray-image";

            img.addEventListener("dragstart", () => {
                draggedImg = img;
            });

            tray.appendChild(img);
        };
        reader.readAsDataURL(file);
    });
});

// Vintage filter toggle
filterBtn.addEventListener("click", () => {
    strip.classList.toggle("vintage");
    document.querySelectorAll(".photo-frame").forEach(frame => {
        frame.classList.toggle("vintage");
    });
});

// Reset photostrip
resetBtn.addEventListener("click", () => {
    // Clear all frames and tray
    strip.querySelectorAll(".photo-frame").forEach(frame => frame.innerHTML = "");
    tray.innerHTML = `<p class="tray-label">Uploaded Photos</p>`;
});

// Export photostrip
exportBtn.addEventListener("click", () => {
    // Temporarily add class for filters if needed
    html2canvas(strip).then(canvas => {
        const link = document.createElement('a');
        link.download = 'photostrip.png';
        link.href = canvas.toDataURL("image/png");
        link.click();
    }).catch(err => console.error(err));
});
