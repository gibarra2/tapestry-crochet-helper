const toHex = (value) => {
    const hex = Math.round(value).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
};
export function convertRGBToHex(r, g, b) {
    const redHex = toHex(r);
    const greenHex = toHex(g);
    const blueHex = toHex(b);
    return `#${redHex}${greenHex}${blueHex}`;
}
export function generateCountMatrixFromColorMatrix(colorMatrix) {
    let countMatrix;
    const rows = colorMatrix.length;
    const cols = colorMatrix[0].length;
    const hasEvenNumberOfRows = rows % 2 === 0;
    if (hasEvenNumberOfRows) {
        countMatrix = countColorsBeginningFromLeftSide(colorMatrix, rows, cols);
    }
    else {
        countMatrix = countColorsBeginningFromRightSide(colorMatrix, rows, cols);
    }
    return countMatrix;
}
const countColorsBeginningFromLeftSide = (colorMatrix, rows, cols) => {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        let count = 1;
        const row = [];
        if (i % 2 == 0) {
            countColorsFromLeftToRight(colorMatrix, i, cols, row, count);
        }
        else {
            countColorsFromRightToLeft(colorMatrix, i, cols, row, count);
        }
        matrix.push(row);
    }
    return matrix;
};
const countColorsBeginningFromRightSide = (colorMatrix, rows, cols) => {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        let count = 1;
        const row = [];
        if (i % 2 == 0) {
            countColorsFromRightToLeft(colorMatrix, i, cols, row, count);
        }
        else {
            countColorsFromLeftToRight(colorMatrix, i, cols, row, count);
        }
        matrix.push(row);
    }
    return matrix;
};
const countColorsFromLeftToRight = (colorMatrix, currRow, cols, countArray, count) => {
    let j = 0;
    while (j < cols) {
        let currColor = colorMatrix[currRow][j];
        if (j > 0) {
            let prevColor = colorMatrix[currRow][j - 1];
            if (currColor === prevColor) {
                count++;
            }
            else {
                count = 1;
            }
        }
        countArray.push(count);
        j++;
    }
};
const countColorsFromRightToLeft = (colorMatrix, currRow, cols, countArray, count) => {
    let j = cols - 1;
    while (j >= 0) {
        let currColor = colorMatrix[currRow][j];
        if (j < cols - 1) {
            let prevColor = colorMatrix[currRow][j + 1];
            if (currColor === prevColor) {
                count++;
            }
            else {
                count = 1;
            }
        }
        countArray.unshift(count);
        j--;
    }
};
