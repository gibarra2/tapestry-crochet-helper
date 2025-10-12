import { convertRGBToHex, generateCountMatrixFromColorMatrix } from "./dataProcessingHelpers.js";
const rowsInput = document.getElementById("rowsInput");
const colsInput = document.getElementById("colsInput");
const sizeInput = document.getElementById("sizeInput");
const gridCanvas = document.getElementById("gridCanvas");
function createGrid(colorMatrix, countMatrix) {
    let table = document.createElement("table");
    const width = parseInt(rowsInput?.value);
    const height = parseInt(colsInput?.value);
    for (let w = 0; w < width; w++) {
        const row = table.insertRow();
        for (let h = 0; h < height; h++) {
            let cell = row.insertCell();
            cell.textContent = countMatrix?.[w]?.[h]?.toString();
            let bgColor = colorMatrix?.[w]?.[h];
            cell.style.backgroundColor = bgColor;
            cell.style.textAlign = "center";
        }
    }
    let children = gridCanvas?.childNodes ? gridCanvas.childNodes : [];
    if (children && children.length === 1) {
        gridCanvas?.replaceChild(table, children[0]);
    }
    else {
        gridCanvas?.append(table);
    }
}
function redrawGridFromImage(event) {
    const gridFile = event.target.elements[2].files[0];
    if (gridFile) {
        const reader = new FileReader();
        reader.addEventListener("load", (e) => {
            const img = document.createElement("img");
            img.addEventListener("load", (e) => {
                const canvas = document.createElement("canvas");
                canvas.width = img.width;
                canvas.height = img.height;
                const context = canvas.getContext("2d");
                context?.drawImage(img, 0, 0);
                const colorMatrix = convertGridImageToColorMatrix(img.width, img.height, context);
                const countMatrix = generateCountMatrixFromColorMatrix(colorMatrix);
                createGrid(colorMatrix, countMatrix);
            });
            if (typeof e.target?.result == "string") {
                img.src = e.target?.result;
            }
        });
        reader.readAsDataURL(gridFile);
    }
}
function convertGridImageToColorMatrix(width, height, context) {
    const rows = parseInt(rowsInput?.value);
    const cols = parseInt(colsInput?.value);
    const cellWidth = width / cols;
    const cellHeight = height / rows;
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            const centerX = j * cellWidth + cellWidth / 2;
            const centerY = i * cellHeight + cellHeight / 2;
            const pixelData = context.getImageData(centerX, centerY, 1, 1).data;
            const hexValue = convertRGBToHex(pixelData[0], pixelData[1], pixelData[2]);
            row.push(hexValue);
        }
        matrix.push(row);
    }
    return matrix;
}
sizeInput?.addEventListener("submit", function (event) {
    event.preventDefault();
    redrawGridFromImage(event);
});
