var rowsInput = document.getElementById("rowsInput");
var colsInput = document.getElementById("colsInput");
var sizeInput = document.getElementById("sizeInput");
var gridCanvas = document.getElementById("gridCanvas");
function createGrid(matrix) {
    var _a;
    var table = document.createElement("table");
    var width = parseInt(rowsInput === null || rowsInput === void 0 ? void 0 : rowsInput.value);
    var height = parseInt(colsInput === null || colsInput === void 0 ? void 0 : colsInput.value);
    for (var w = 0; w < width; w++) {
        var row = table.insertRow();
        for (var h = 0; h < height; h++) {
            var cell = row.insertCell();
            var bgColor = (_a = matrix === null || matrix === void 0 ? void 0 : matrix[w]) === null || _a === void 0 ? void 0 : _a[h];
            cell.style.backgroundColor = bgColor;
        }
    }
    var children = (gridCanvas === null || gridCanvas === void 0 ? void 0 : gridCanvas.childNodes)
        ? gridCanvas.childNodes
        : [];
    if (children && children.length === 1) {
        gridCanvas === null || gridCanvas === void 0 ? void 0 : gridCanvas.replaceChild(table, children[0]);
    }
    else {
        gridCanvas === null || gridCanvas === void 0 ? void 0 : gridCanvas.append(table);
    }
}
function redrawGridFromImage(event) {
    var gridFile = event.target.elements[2].files[0];
    if (gridFile) {
        var reader = new FileReader();
        reader.addEventListener("load", function (e) {
            var _a, _b;
            var img = document.createElement("img");
            img.addEventListener("load", function (e) {
                var canvas = document.createElement("canvas");
                canvas.width = img.width;
                canvas.height = img.height;
                var context = canvas.getContext("2d");
                context === null || context === void 0 ? void 0 : context.drawImage(img, 0, 0);
                var matrix = convertGridImageToMatrix(img.width, img.height, context);
                createGrid(matrix);
            });
            if (typeof ((_a = e.target) === null || _a === void 0 ? void 0 : _a.result) == "string") {
                img.src = (_b = e.target) === null || _b === void 0 ? void 0 : _b.result;
            }
        });
        reader.readAsDataURL(gridFile);
    }
}
var toHex = function (value) {
    var hex = Math.round(value).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
};
function convertRGBToHex(r, g, b) {
    var redHex = toHex(r);
    var greenHex = toHex(g);
    var blueHex = toHex(b);
    return "#".concat(redHex).concat(greenHex).concat(blueHex);
}
function convertGridImageToMatrix(width, height, context) {
    var rows = parseInt(rowsInput === null || rowsInput === void 0 ? void 0 : rowsInput.value);
    var cols = parseInt(colsInput === null || colsInput === void 0 ? void 0 : colsInput.value);
    var cellWidth = width / cols;
    var cellHeight = height / rows;
    var matrix = [];
    for (var i = 0; i < rows; i++) {
        var row = [];
        for (var j = 0; j < cols; j++) {
            var centerX = j * cellWidth + cellWidth / 2;
            var centerY = i * cellHeight + cellHeight / 2;
            var pixelData = context.getImageData(centerX, centerY, 1, 1).data;
            var hexValue = convertRGBToHex(pixelData[0], pixelData[1], pixelData[2]);
            row.push(hexValue);
        }
        matrix.push(row);
    }
    return matrix;
}
sizeInput === null || sizeInput === void 0 ? void 0 : sizeInput.addEventListener("submit", function (event) {
    event.preventDefault();
    redrawGridFromImage(event);
});
