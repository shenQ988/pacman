class Ghost{
    constructor(x, y, width, height, speed,  frame){
        this.x = x;
        this.y = y;
        this.width  = width;
        this. height = height;
        this.speed = speed;
        this.currentFrame = frame;
        this.frameCount = 4;
        
        this.direction = this.getRandomDirection();
        
        
    }


    getRandomDirection (){
        const directions = [direction_up, direction_down, direction_left, direction_right];
        return directions[Math.floor(Math.random() *4)];
    }

    moveProcess (){
        switch(this.direction){
            case direction_up : this.y -= this.speed; break;
            case direction_down: this.y += this.speed; break;
            case direction_left: this.x -= this.speed; break;
            case direction_right: this.x += this.speed; break;
        }
        let attempts = 0;
        while (this.checkCollision() && attempts < 10){
            this.moveBackward();
            this.direction = this.getRandomDirection();
            attempts ++;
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

    draw(){
        let halfWidth = ghostFrame.width /2;
        let halfHeight = ghostFrame.height / 2;
        let coordX = Math.floor(this.currentFrame / 2);
        let coordY = this.currentFrame % 2;
        canvasContext.drawImage(ghostFrame, coordY * halfWidth, coordX* halfHeight,  halfWidth, halfHeight,  // source width & height
        this.x, this.y,         // destination x & y on canvas
         blockSize, blockSize );

    }



}