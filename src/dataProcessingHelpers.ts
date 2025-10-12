const toHex = (value: number): string => {
  const hex: string = Math.round(value).toString(16);
  return hex.length === 1 ? "0" + hex : hex;
};

export function convertRGBToHex(r: number, g: number, b: number) {
  const redHex = toHex(r);
  const greenHex = toHex(g);
  const blueHex = toHex(b);

  return `#${redHex}${greenHex}${blueHex}`;
}

export function generateCountMatrixFromColorMatrix(colorMatrix: string[][]): number[][] {
  let countMatrix: number[][];
  const rows: number = colorMatrix.length;
  const cols: number = colorMatrix[0]!.length;

  const hasEvenNumberOfRows: boolean = rows % 2 === 0;

  if (hasEvenNumberOfRows) {
    countMatrix = countColorsBeginningFromLeftSide(colorMatrix, rows, cols);
  } else {
    countMatrix = countColorsBeginningFromRightSide(colorMatrix, rows, cols);
  }

  return countMatrix;
}

const countColorsBeginningFromLeftSide = (colorMatrix: string[][], rows: number, cols: number): number[][] => {
  const matrix: number[][] = [];

  for (let i = 0; i < rows; i++) {
    let count: number = 1;
    const row: number[] = [];

    if (i % 2 == 0) {
      countColorsFromLeftToRight(colorMatrix, i, cols, row, count);
    } else {
      countColorsFromRightToLeft(colorMatrix, i, cols, row, count);
    }

    matrix.push(row);
  }

  return matrix;
};

const countColorsBeginningFromRightSide = (colorMatrix: string[][], rows: number, cols: number): number[][] => {
  const matrix: number[][] = [];

  for (let i = 0; i < rows; i++) {
    let count: number = 1;
    const row: number[] = [];

    if (i % 2 == 0) {
      countColorsFromRightToLeft(colorMatrix, i, cols, row, count);
    } else {
      countColorsFromLeftToRight(colorMatrix, i, cols, row, count);
    }

    matrix.push(row);
  }

  return matrix;
};

const countColorsFromLeftToRight = (
  colorMatrix: string[][],
  currRow: number,
  cols: number,
  countArray: number[],
  count: number
) => {
  let j: number = 0;

  while (j < cols) {
    let currColor: string | undefined = colorMatrix[currRow]![j];

    if (j > 0) {
      let prevColor: string | undefined = colorMatrix[currRow]![j - 1];

      if (currColor === prevColor) {
        count++;
      } else {
        count = 1;
      }
    }

    countArray.push(count);

    j++;
  }
};

const countColorsFromRightToLeft = (
  colorMatrix: string[][],
  currRow: number,
  cols: number,
  countArray: number[],
  count: number
) => {
  let j: number = cols - 1;

  while (j >= 0) {
    let currColor: string | undefined = colorMatrix[currRow]![j];

    if (j < cols - 1) {
      let prevColor: string | undefined = colorMatrix[currRow]![j + 1];

      if (currColor === prevColor) {
        count++;
      } else {
        count = 1;
      }
    }

    countArray.unshift(count);

    j--;
  }
};
