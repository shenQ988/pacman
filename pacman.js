

class Pacman{
    constructor(x, y, width, height, speed){
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;

        this.currentFrame = 1;
        this.frameCount = 7;

        this.direction = direction_right; 
        this.next_direction = direction_right;
       
        setInterval(() => {
            this.changeAnimation();
        }, 100);

    }

    moveProcess (){
        this.changeDirection();
        this.moveForward();
        if (this.checkCollision()){
            this.moveBackward();
            return;
        }
        

    }

    changeDirection() {
        if (this.direction === this.next_direction) return;

        let oldDirection = this.direction;
        this.direction = this.next_direction;

        this.moveForward();
        if (this.checkCollision()) {
        // Collision: undo move and revert direction
            this.moveBackward();
            this.direction = oldDirection;
        } 
        // else {
        //     // No collision: undo the temporary moveForward(), real movement happens in moveProcess()
        //     this.moveBackward(); 
        // }
    }



    eat(){
       const corners = [
    [Math.floor(this.y / blockSize), Math.floor(this.x / blockSize)], // top-left
    [Math.floor(this.y / blockSize), Math.floor((this.x + this.width - 1) / blockSize)], // top-right
    [Math.floor((this.y + this.height - 1) / blockSize), Math.floor(this.x / blockSize)], // bottom-left
    [Math.floor((this.y + this.height - 1) / blockSize), Math.floor((this.x + this.width - 1) / blockSize)] // bottom-right
];
    for (const [row, col] of corners){
        if (map[row][col] == 2){
            map[row][col] = 3;
            score ++;
           
        }
    }



    }


    moveForward(){
        switch(this.direction){
            case direction_up:
                this.y -= this.speed;
                break;
            case direction_down:
                this.y += this.speed;
                break;
            case direction_left:
                this.x -= this.speed;
                break;
            case direction_right:
                this.x += this.speed;
                break;
        }

    }

    moveBackward(){
        switch(this.direction){
            case direction_up:
                this.y += this.speed;
                break;
            case direction_down:
                this.y -= this.speed;
                break;
            case direction_left:
                this.x += this.speed;
                break;
            case direction_right:
                this.x -= this.speed;
                break;
        }   
    }

checkCollision() {
   
 const corners = [
    [Math.floor(this.y / blockSize), Math.floor(this.x / blockSize)], // top-left
    [Math.floor(this.y / blockSize), Math.floor((this.x + this.width - 1) / blockSize)], // top-right
    [Math.floor((this.y + this.height - 1) / blockSize), Math.floor(this.x / blockSize)], // bottom-left
    [Math.floor((this.y + this.height - 1) / blockSize), Math.floor((this.x + this.width - 1) / blockSize)] // bottom-right
];
    for (const [row, col] of corners) {
       
        console.log("Corner:", row, col);
    if (
        row < 0 || row >= map.length ||
        col < 0 || col >= map[row].length // <-- safer than map[0].length
    ) {
        return true; // Out of bounds
    }
    

    if (map[row][col] === 1) {
        return true; // Collides with wall
    }
}
return false;

}

    checkGhostCollision(){
        for (let i = 0; i < ghosts.length; i ++){
            let ghost = ghosts[i];
            if (!(this.x + blockSize - 1< ghost.x || 
                this.x > ghost.x + blockSize - 1 || 
                this.y + blockSize - 1 < ghost.y ||
                this.y > ghost.y + blockSize - 1
            )) {
                return true;
            }

        }
        return false;

    }
    
    changeAnimation(){
        this.currentFrame++;
        if (this.currentFrame > this.frameCount) {
            this.currentFrame = 1;
        }

    }

    // draw(){
    //     canvasContext.save();
    //     canvasContext.translate(this.x + this.width/2, this.y + this.height/2);
    //     canvasContext.rotate((this.direction * Math.PI*90)/ 180);
    //     canvasContext.translate(-this.x - this.width/2, -this.y - this.height/2);
    //     canvasContext.drawImage(pacmanFrame, (this.currentFrame - 1) *blockSize, 0, blockSize, blockSize, this.x, this.y, this.width, this.height);
    //     canvasContext.restore();
       
    // }
    draw(){
    // Determine the rotation angle based on direction
    let angle = 0;
    switch(this.direction){
        case direction_right: angle = 0; break;        // Right → 0 radians
        case direction_left: angle = Math.PI; break;   // Left → 180°
        case direction_up: angle = -Math.PI / 2; break; // Up → -90°
        case direction_down: angle = Math.PI / 2; break; // Down → 90°
    }

    canvasContext.save();
    // Move the origin to the center of Pac-Man
    canvasContext.translate(this.x + this.width/2, this.y + this.height/2);
    canvasContext.rotate(angle); // Rotate according to direction
    // Move origin back and draw the sprite
    canvasContext.translate(-this.x - this.width/2, -this.y - this.height/2);

    canvasContext.drawImage(
        pacmanFrame,
        (this.currentFrame - 1) * blockSize,
        0,
        blockSize,
        blockSize,
        this.x,
        this.y,
        this.width,
        this.height
    );

    canvasContext.restore();
}


}