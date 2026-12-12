class Canvas {
    constructor(numRows, numCols, cellWidth, container){
        this.numRows = numRows;
        this.numCols = numCols;
        this.cellWidth = cellWidth;
        this.cells = [];
        this.container = container;
    }

    //creates empty array of cells and adds them to the contiainer
    start(){
        const span = document.createElement('span');
		span.className = 'cell';

		for (let row = 0; row < this.numRows; row++) {
			this.cells.push([]);
			for (let col = 0; col < this.numCols; col++) {
				let cell = span.cloneNode();
				cell.style.left = `${col * (this.cellWidth)}px`;
				cell.style.top = `${row * (this.cellWidth)}px`;
				this.container.appendChild(cell);
				this.cells[row][col] = cell;
			}
        }
    }

    //changes the background color of the selected cell to desired color and swaps its class
    fillCell(e) {
			let selectedCell = e.target;
			selectedCell.className = 'cellSelected';
			selectedCell.style.backgroundColor = color;

	}

    //resets the entire canvas to a blank state
    clearCanvas() {
        for (let row = 0; row < this.numRows; row++) {
				for (let col = 0; col < this.numCols; col++) {
					let cell = this.cells[row][col];
					cell.className = 'cell';
					cell.style.backgroundColor = "white";
				}
			}
    }

    //Adds all the cells stored in this canvas to the container
    load(){
        for(let row = 0; row < this.numRows; row++){
            for(let col = 0; col < this.numCols; col++){
				this.container.appendChild(this.cells[row][col]);
            }
        }
    }

    //Removes all current cells in a container
    resetContainer(){
        for(let row = 0; row < this.numRows; row++){
            for(let col = 0; col < this.numCols; col++){
				this.container.removeChild(this.cells[row][col]);
            }
        }
    }

    //Returns the background color of the targeted cell
    getCellColor(e){
        return e.target.style.backgroundColor;
    }
}