import gameConfig from "./game-config.js";

class Rectangle {
	/*
    Represents every type of rectangle.
    It is defined by x and y coordinates of upper left apex,
    width, height and by color that it is filled by.
    Contains method 'draw' that can draw rectangle
    which has white shadow on the canvas.
    */
	constructor(x, y, width, height, color) {
		this.x = x;
		this.y = y;
		this.width = width;
		this.height = height;
		this.color = color;
	}

	draw(canvasContext) {
		canvasContext.save();
		canvasContext.shadowBlur = gameConfig.shadeParameter;
		canvasContext.shadowColor = "white";
		canvasContext.fillStyle = this.color;
		canvasContext.fillRect(this.x, this.y, this.width, this.height);
		canvasContext.restore();
	}
}

export class Tile extends Rectangle {
	/*
    Represents static type of rectangle.
    Properties width and height are always accessed from
    application's configuration file (game-config.js).
    Contains boolean field 'visible' which gives information
    whether the tile was crushed by the ball or not.
    */
	constructor(x, y, color) {
		super(x, y, gameConfig.tileWidth, gameConfig.tileHeight, color);
		this.visible = true;
	}
}

export class Stick extends Rectangle {
	/*
    Represents dynamic type of rectangle.
    Properties width, height and speed are always accessed
    from application's configuration file (game-config.js).
    Contains integer field 'speed' which describes how
    fast can the stick move horizontally.
    Contains integer field 'direction' which describes
    in which direction can stick move or stay still.
    Contains method move which updates the value of x
    coordinate of stick's upper left apex on the canvas.
    */
	constructor(x, y) {
		super(x, y, gameConfig.stickWidth, gameConfig.stickHeight, "white");
		this.speed = gameConfig.stickSpeed;
		this.direction = 0;
	}

	move() {
		this.x += this.direction * this.speed;

		if (this.x < 0) {
			this.x = 0;
		} else if (this.x + this.width > gameConfig.canvasWidth) {
			this.x = gameConfig.canvasWidth - this.width;
		}
	}
}

export class Ball extends Rectangle {
	/*
    Represents dynamic type of rectangle.
    Properties width and height are always accessed from
    application's configuration file (game-config.js).
    Contains integer field 'speedX' which describes how
    fast can the stick move horizontally.
    Contains integer field 'speedY' which describes how
    fast can the stick move vertically.
    Contains method 'move' which updates the values of
    coordinates of stick's upper left apex on the canvas.
    */
	constructor(x, y, speedX, speedY) {
		super(x, y, gameConfig.ballWidth, gameConfig.ballWidth, "gray");
		this.speedX = speedX;
		this.speedY = speedY;
	}

	move() {
		this.x += this.speedX;
		this.y += this.speedY;

		if (this.x < 0) {
			this.x = 0;
		} else if (this.x + this.width > gameConfig.canvasWidth) {
			this.x = gameConfig.canvasWidth - this.width;
		} else if (this.y < 0) {
			this.y = 0;
		}
	}
}
