const canvas = document.getElementById("canvas");
const canvasContext = canvas.getContext("2d");

const pacmanFrame =document.getElementById("animations");
const ghostFrame = document.getElementById("ghosts");
const direction_up = 1;
const direction_down = 2;
const direction_left = 3;
const direction_right = 4;
const fps = 30;
const blockSize = 20; // Size of each block in the map
const wallColor = "#342DCA"
const wallBorder = blockSize / 10;

const wallInnerColor = "black"
const foodColor = "#ffbefaff";
let lives = 3;

let createRect = (x, y, width, height, color) => {
    canvasContext.fillStyle = color;
    canvasContext.fillRect(x, y, width, height);
};

let isInvulnerable = false;
let vulnerableTimer = 0;
let score = 0;
let gameIsOver = false;
let youWin = false;



let map =  [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 2, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1],
    [2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2],
    [1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 2, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1],
    [1, 1, 2, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 2, 1, 2, 2, 1, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
]

let ghosts = [];


let gameLoop = () => {
    update();
    drawMap();
    if(gameIsOver){
        drawGameOver();
    }
    if (youWin){
        drawWin();
    }
};



let gameOver = () => {
     clearInterval(gameInterval);
     drawMap();
    drawGameOver();
   
    
    
};

let drawGameOver = () =>{
    canvasContext.font = "18px 'Press Start 2P'";
    canvasContext.fillStyle = "white";
    canvasContext.fillText("Game Over!", 120, 270);

};




let drawLives = () => {
    canvasContext.font = "18px 'Press Start 2P'";
    canvasContext.fillStyle = "white";
    canvasContext.fillText("Lives: " + lives,200, blockSize * (map.length+ 1) + 20);
    
};

let drawWin = () => {
    canvasContext.font = "18px 'Press Start 2P'";
    canvasContext.fillStyle = "white";
    canvasContext.fillText("You Win!", 120, 270);

};

let update = () => {
    //todo
    if (!gameIsOver && !youWin) {
         pacman.moveProcess();
    pacman.eat();
    ghosts.forEach((g, i) => {
    console.log(`Ghost ${i}: x=${g.x}, y=${g.y}, frame=${g.currentFrame}, direction=${g.direction}`);
});
    ghosts.forEach(ghost => {ghost.moveProcess(); ghost.draw()});
    
    if (score == 221){
        youWin = true;
        
    }
    if (pacman.checkGhostCollision()){
        if (!isInvulnerable) {
         lives--;
        isInvulnerable = true;
        vulnerableTimer = 20;

        if (lives <= 0) { // check immediately after decrement
            gameIsOver = true;
        }
       
    }
}
     if (isInvulnerable){
            vulnerableTimer --;
            if (vulnerableTimer <=0){
                isInvulnerable = false;
            }
    }


    }
   


};


let createGhosts = () => {
    ghosts.push(new Ghost(blockSize * 10, blockSize * 4, blockSize, blockSize, blockSize/4, 1));
    ghosts.push(new Ghost(blockSize * 1, blockSize * 15, blockSize, blockSize, blockSize/4, 2));
    ghosts.push(new Ghost(blockSize * 12, blockSize * 16, blockSize, blockSize, blockSize/4, 3));
    ghosts.push(new Ghost(blockSize * 7, blockSize * 4, blockSize, blockSize, blockSize/4, 0));
};

let drawMap = () => {
    //todo
    createRect(0, 0, canvas.width, canvas.height, "black"); // Clear the canvas
    drawWalls();
    drawFoods();
    pacman.draw();
    ghosts.forEach(ghost => { ghost.draw()});
    drawScore();
    drawLives();


};

let gameInterval = setInterval(gameLoop, 1000 / fps); // Calls gameLoop 30 times per second if fps = 30


let drawWalls = () => {
    const borderThickness = blockSize / 3; // Adjust thickness as needed
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            if (map[row][col] === 1) {
                // Draw the thick outer border (wallColor)
                createRect(
                    col * blockSize,
                    row * blockSize,
                    blockSize,
                    blockSize,
                    wallColor
                );
                // Draw the inner black rectangle to make the wall hollow
                createRect(
                    col * blockSize + wallBorder,
                    row * blockSize + wallBorder,
                    blockSize - wallBorder * 2,
                    blockSize - wallBorder * 2,
                    wallInnerColor
                );
            }
        }
    }
}

let drawFoods = () => {
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col <  map[row].length; col++){
            if (map[row][col] === 2){
                createRect(col * blockSize + blockSize / 2, 
                    row * blockSize + blockSize / 2, 
                    blockSize / 6, 
                    blockSize / 6,
                    foodColor);
                    
                   
            }
        }
  

}
};

let drawScore = () => {
    canvasContext.save();
    canvasContext.font = "18px 'Press Start 2P'";
     canvasContext.fillStyle = "white";
     canvasContext.fillText("Score: " + score, 0, blockSize*(map.length + 1) + 20 );
};

let createNewPacman = () => {

    pacman = new Pacman(
        blockSize ,
        blockSize,
        blockSize ,
        blockSize,
        blockSize / 5
    );

}


document.addEventListener("keydown", (event) => {
    const key = event.key; // modern replacement for keyCode
    if (["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(key)) {
        event.preventDefault();
    }
    setTimeout(() => { 
        switch(key) {
            case "ArrowLeft":
            case "a":
            case "A":
                console.log("Left key pressed");
                pacman.next_direction = direction_left;
                break;
            case "ArrowUp":
            case "w":
            case "W":
                console.log("Up key pressed");
                pacman.next_direction = direction_up;
                break;
            case "ArrowRight":
            case "d":
            case "D":
                pacman.next_direction = direction_right;
                break;
            case "ArrowDown":
            case "s":
            case "S":
                pacman.next_direction = direction_down;
                break;
        }
    }, 1); // tiny delay if needed
});


createNewPacman();
createGhosts();