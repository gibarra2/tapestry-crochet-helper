const rowsInput: HTMLInputElement | null = document.getElementById(
  "rowsInput"
) as HTMLInputElement;
const colsInput: HTMLInputElement | null = document.getElementById(
  "colsInput"
) as HTMLInputElement;
const sizeInput: HTMLElement | null = document.getElementById("sizeInput");
const gridCanvas: HTMLElement | null = document.getElementById("gridCanvas");

function createGrid(matrix: string[][]) {
  let table: HTMLTableElement = document.createElement("table");
  const width: number = parseInt(rowsInput?.value!);
  const height: number = parseInt(colsInput?.value!);

  for (let w = 0; w < width; w++) {
    const row: HTMLTableRowElement = table.insertRow();
    for (let h = 0; h < height; h++) {
      let cell: HTMLTableCellElement = row.insertCell();
      let bgColor: string | undefined = matrix?.[w]?.[h];

      cell.style.backgroundColor = bgColor!;
    }
  }

  let children: NodeListOf<ChildNode> | [] = gridCanvas?.childNodes
    ? gridCanvas.childNodes
    : [];
  if (children && children.length === 1) {
    gridCanvas?.replaceChild(table, children[0]!);
  } else {
    gridCanvas?.append(table);
  }
}

function redrawGridFromImage(event: Event) {
  const gridFile: File | undefined = (
    (event.target as HTMLFormElement).elements[2] as HTMLInputElement
  ).files![0];

  if (gridFile) {
    const reader: FileReader = new FileReader();

    reader.addEventListener("load", (e) => {
      const img: HTMLImageElement = document.createElement("img");

      img.addEventListener("load", (e) => {
        const canvas: HTMLCanvasElement = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const context: CanvasRenderingContext2D | null =
          canvas.getContext("2d");
        context?.drawImage(img, 0, 0);

        const matrix: string[][] = convertGridImageToMatrix(
          img.width,
          img.height,
          context!
        );

        createGrid(matrix);
      });

      if (typeof e.target?.result == "string") {
        img.src = e.target?.result;
      }
    });

    reader.readAsDataURL(gridFile);
  }
}

const toHex = (value: number): string => {
  const hex: string = Math.round(value).toString(16);
  return hex.length === 1 ? "0" + hex : hex;
};

function convertRGBToHex(r: number, g: number, b: number) {
  const redHex = toHex(r);
  const greenHex = toHex(g);
  const blueHex = toHex(b);

  return `#${redHex}${greenHex}${blueHex}`;
}

function convertGridImageToMatrix(
  width: number,
  height: number,
  context: CanvasRenderingContext2D
): string[][] {
  const rows: number = parseInt(rowsInput?.value!);
  const cols: number = parseInt(colsInput?.value!);

  const cellWidth: number = width / cols;
  const cellHeight: number = height / rows;

  const matrix: string[][] = [];

  for (let i = 0; i < rows; i++) {
    const row: string[] = [];
    for (let j = 0; j < cols; j++) {
      const centerX: number = j * cellWidth + cellWidth / 2;
      const centerY: number = i * cellHeight + cellHeight / 2;

      const pixelData: ImageDataArray = context.getImageData(
        centerX,
        centerY,
        1,
        1
      ).data;
      const hexValue: string = convertRGBToHex(
        pixelData[0]!,
        pixelData[1]!,
        pixelData[2]!
      );
      row.push(hexValue);
    }
    matrix.push(row);
  }

  return matrix;
}

sizeInput?.addEventListener("submit", function (event: Event) {
  event.preventDefault();
  redrawGridFromImage(event);
});
