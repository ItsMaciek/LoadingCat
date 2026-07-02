const draggable = Array.from(document.querySelectorAll(".draggable"));

let isMousePressed = false;
let startMouseX = 0;
let startMouseY = 0;
let startLeft = 0;
let startTop = 0;
let draggedElement = null;

draggable.forEach((element) => {
    element.addEventListener("mousedown", (event) => {
        isMousePressed = true;

        if (draggedElement) {
            draggedElement.style.zIndex = "0";
        }

        draggedElement = element;
        draggedElement.style.zIndex = "1";

        // Record where the mouse started
        startMouseX = event.clientX;
        startMouseY = event.clientY;

        // Record the element's current offset (default 0 if unset)
        startLeft = parseFloat(element.style.left) || 0;
        startTop = parseFloat(element.style.top) || 0;

        event.preventDefault();
    });
});

document.addEventListener("mouseup", () => {
    isMousePressed = false;
});

document.addEventListener("mousemove", (event) => {
    if (!isMousePressed || !draggedElement) return;

    const deltaX = event.clientX - startMouseX;
    const deltaY = event.clientY - startMouseY;

    draggedElement.style.left = startLeft + deltaX + "px";
    draggedElement.style.top = startTop + deltaY + "px";
});