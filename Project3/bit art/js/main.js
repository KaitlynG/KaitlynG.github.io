let color = "black";	//the current color that will get drawn
let eyedropperActive = false;	//tracks if the user is using the eyedropper tool or not

//loud audio files
clickSound = new Howl({
    src: ["Audio/uiButtonClick.mp3"]
});

let colors = ["aqua", "black", "blue", "brown", "chocolate", "DarkGray", "green", "red", "magenta", "orange", "tan", "white", "wheat", "yellow"];	//starting colors

//set up the starting color-pallete with all colors from the array above
let colorPalete = document.querySelector("#color-pallete");
for (let i = 0; i < colors.length; i++) {
    let colorCell = document.createElement('span');
    colorCell.style.backgroundColor = colors[i];
    colorCell.setAttribute("value", colors[i]);

    //Add unique onclick event for pallet cells
    colorCell.onclick = (e) => {
        palletOnClick(e);
    }

    //Add cell to the pallet
    colorPalete.appendChild(colorCell);
}

//Canvas dimensions
const numCols = 30;
const numRows = 20;
const cellWidth = 25;

//container contianing all of the canvas cells
const container = document.querySelector("#gridContainer");

//Creates a new canvas
let canvas = new Canvas(numRows, numCols, cellWidth, container);

//Fills the container with empty cells
canvas.start();

// Set default on load
let currentTool = "pencil";
container.classList.add("pencil-cursor");


//Changes what the cursor looks like based on given paramaters
function setTool(toolName, cursorClass) {
    currentTool = toolName;
    container.classList.remove("pencil-cursor", "eraser-cursor", "eyedropper-cursor");
    container.classList.add(cursorClass);
}

//Helper function that provides onclick functionality for cells in the color chooser
function palletOnClick(e) {
    setTool("pencil", "pencil-cursor");
    eyedropperActive = false;

    const prev = colorPalete.querySelector(".selectedColor");

    if (prev) prev.classList.remove("selectedColor");

    color = e.target.getAttribute("value");
    e.target.classList.add("selectedColor");
}

//Triggers when the container is clicked on
container.onclick = (e) => {
    //If the user is using the eyedropper, copy the color instead of filling in the cell
    if (eyedropperActive) {
        const pickedColor = canvas.getCellColor(e);
        if (pickedColor) {
            color = pickedColor;
            eyedropperActive = false;
        }
    }
    //Fill in the cell in any other scenario
    else canvas.fillCell(e);
}


//tracks mouse status
let mouseIsDown = false;

//Allows for the user to draw while dragging their mouse across the canvas
container.onmousemove = (e) => {
    e.preventDefault();
    //Ensures that this only occurs when the mouse is down and when dropper is inactive
    if (mouseIsDown && !eyedropperActive) canvas.fillCell(e);
}

//sets the mouseIsDown variable
container.onmousedown = (e) => {
    e.preventDefault();
    mouseIsDown = true;
};

//sets the mouseIsDown variable
window.onmouseup = (e) => {
    e.preventDefault();
    mouseIsDown = false;
}

//Calls on the current canvas's clearCanvas function when the button is clicked, resulting in resetting the canvas to a clean state
document.querySelector("#clearButton").onclick = () => {
    canvas.clearCanvas();
    clickSound.play();  //play sound effect
}

//Adds the inputted color to the pallet when the button is clicked
document.querySelector("#addColor").onclick = (e) => {
    //play sound effect
    clickSound.play();

    let newColor = document.querySelector("#colorPicker").value;
    let colorCell = document.createElement('span');
    colorCell.style.backgroundColor = newColor;
    colorCell.setAttribute("value", newColor);
    colorCell.onclick = (e) => {
        palletOnClick(e);
    }
    colorPalete.appendChild(colorCell);
}


//saved project funtionality
let savedProjectList = document.querySelector("#projectList");


document.querySelector("#saveButton").onclick = () => {
    //play audio
    clickSound.play();

    //create the list and button element
    let project = document.createElement('li')
    let button = document.createElement('button')

    //set the button text according to the user's entered project name
    if (document.querySelector("#projectName").value) button.innerHTML = document.querySelector("#projectName").value;
    else button.innerHTML = "Untitled";

    //store the current canvas in the button
    button.savedCanvas = canvas;

    //When the button is clicked, the canvas clears out all current cells and loads the canvas saved in the button
    button.onclick = () => {
        //play sound effect
        clickSound.play();

        canvas.resetContainer();
        button.savedCanvas.load();
        canvas = button.savedCanvas;
    }

    //Add list item
    project.appendChild(button);
    savedProjectList.appendChild(project);

}

//create new blank canvas
document.querySelector("#newButton").onclick = () => {
    //play sound effect
    clickSound.play();

    canvas.resetContainer();
    canvas = new Canvas(numRows, numCols, cellWidth, container);
    canvas.start();
    document.querySelector("#projectName").value = "";
}

//eraser functionality
document.querySelector("#eraserTool").onclick = () => {
    //play sound effect
    clickSound.play();

    setTool("eraser", "eraser-cursor");
    color = "white";
}


//eye dropper functionality
document.querySelector("#eyeDropper").onclick = (e) => {
    //play sound effect
    clickSound.play();

    setTool("eyedropper", "eyedropper-cursor");
    eyedropperActive = true;
}