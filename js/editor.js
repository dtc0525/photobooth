// Elements
const strip = document.getElementById("strip");
const upload = document.getElementById("upload");
const filterBtn = document.getElementById("filterBtn");
const tray = document.getElementById("imageTray");
const resetBtn = document.getElementById("resetBtn");
const exportBtn = document.getElementById("exportBtn");

// Track dragged image
let draggedImg = null;

// Upload images
upload.addEventListener("change", () => {
    tray.innerHTML = `<p class="tray-label">Uploaded Photos</p>`;

    [...upload.files].forEach(file => {
        const reader = new FileReader();
        reader.onload = () => {
            const img = document.createElement("img");
            img.src = reader.result;
            img.classList.add("tray-image");
            img.draggable = true;

            img.addEventListener("dragstart", () => {
                draggedImg = img;
            });

            tray.appendChild(img);
        };
        reader.readAsDataURL(file);
    });
});

// Add images to strip on click
tray.addEventListener("click", e => {
    if (e.target && e.target.tagName === "IMG") {
        const newImg = e.target.cloneNode(true);
        newImg.classList.remove("tray-image");
        newImg.classList.add("user-image");

        // Default position
        newImg.style.position = "absolute";
        newImg.style.top = "50px";
        newImg.style.left = "50px";
        newImg.style.width = "80px";
        newImg.style.height = "80px";

        // Make draggable
        let offsetX, offsetY;
        newImg.addEventListener("mousedown", e => {
            offsetX = e.offsetX;
            offsetY = e.offsetY;

            const onMouseMove = (eMove) => {
                newImg.style.top = (eMove.clientY - strip.getBoundingClientRect().top - offsetY) + "px";
                newImg.style.left = (eMove.clientX - strip.getBoundingClientRect().left - offsetX) + "px";
            };

            document.addEventListener("mousemove", onMouseMove);

            document.addEventListener("mouseup", () => {
                document.removeEventListener("mousemove", onMouseMove);
            }, { once: true });
        });

        strip.appendChild(newImg);
    }
});

// Vintage filter toggle
filterBtn.addEventListener("click", () => {
    strip.classList.toggle("vintage");
});

// Reset strip
resetBtn.addEventListener("click", () => {
    document.querySelectorAll(".user-image").forEach(img => img.remove());
    tray.innerHTML = `<p class="tray-label">Uploaded Photos</p>`;
});

// Export photostrip
exportBtn.addEventListener("click", () => {
    html2canvas(strip).then(canvas => {
        const link = document.createElement('a');
        link.download = 'photostrip.png';
        link.href = canvas.toDataURL("image/png");
        link.click();
    }).catch(err => console.error(err));
});

const templates = document.querySelectorAll(".strip-template");

// Example: let user choose template (you can replace this with buttons or a select)
function selectTemplate(index) {
    templates.forEach((tpl, i) => {
        tpl.classList.toggle("active", i === index);
    });

    // Remove existing user images when switching templates
    document.querySelectorAll(".user-image").forEach(img => img.remove());
}

// Example usage: choose first template
selectTemplate(0);

// Later you can add UI buttons for the user to switch templates:
document.getElementById("templateBtn1").addEventListener("click", () => selectTemplate(0));
document.getElementById("templateBtn2").addEventListener("click", () => selectTemplate(1));
document.getElementById("templateBtn3").addEventListener("click", () => selectTemplate(2));
