import gameConfig from "./game-config.js";
import { Tile, Stick, Ball } from "./objects.js";

const canvas = document.getElementById("game-container");
const canvasContext = canvas.getContext("2d");

/*
Draws the welcome message in the middle of the canvas.
Fonts and sizes used is this function are accessed
from application's configuration file (game-config.js).
*/
export const renderStart = (gameState) => {
	canvas.width = gameConfig.canvasWidth;
	canvas.height = gameConfig.canvasHeight;

	const titleSize = gameConfig.startTitleTextSize;
	const subtitleSize = gameConfig.startSubtitleTextSize;
	const gap = gameConfig.startTextGap;

	canvasContext.save();
	canvasContext.fillStyle = "white";
	canvasContext.textAlign = "center";
	canvasContext.textBaseline = "top";

	canvasContext.font = `bold ${titleSize}px Helvetica`;
	canvasContext.fillText(
		"BREAKOUT",
		gameConfig.canvasWidth / 2,
		(gameConfig.canvasHeight - titleSize - subtitleSize - gap) / 2
	);

	canvasContext.font = `italic bold ${subtitleSize}px Helvetica`;
	canvasContext.fillText(
		"Press SPACE to begin",
		gameConfig.canvasWidth / 2,
		(gameConfig.canvasHeight - titleSize - subtitleSize - gap) / 2 +
			titleSize +
			gap
	);
	canvasContext.restore();

	generateTiles(gameState);
	generateStick(gameState);
	generateBall(gameState);
};

/*
Draws the message about player's win or loss
in the middle of the canvas.
Fonts and sizes used is this function are accessed
from application's configuration file (game-config.js).
*/
export const renderEnd = (gameState) => {
	clearRectangle(0, 0, gameConfig.canvasWidth, gameConfig.canvasHeight);

	const titleSize = gameConfig.endTitleTextSize;

	canvasContext.save();
	canvasContext.fillStyle = "yellow";
	canvasContext.textAlign = "center";
	canvasContext.textBaseline = "top";
	canvasContext.font = `bold ${titleSize}px Helvetica`;
	canvasContext.fillText(
		gameState.score === gameConfig.numberOfTiles ? "YOU WIN" : "GAME OVER",
		gameConfig.canvasWidth / 2,
		(gameConfig.canvasHeight - titleSize) / 2
	);
	canvasContext.restore();

	gameState.score = 0;
	localStorage.setItem("bestScore", String(gameState.bestScore));
	generateTiles(gameState);
	generateStick(gameState);
	generateBall(gameState);
};

/*
Draws the score section on the canvas.
Fonts and paddings used is this function are accessed
from application's configuration file (game-config.js).
*/
export const renderScoreHeader = (gameState) => {
	clearRectangle(
		0,
		0,
		gameConfig.canvasWidth,
		gameConfig.canvasPadding +
			gameConfig.scoreHeaderTextSize +
			gameConfig.scoreHeaderDownPadding
	);

	const textSize = gameConfig.scoreHeaderTextSize;
	const currentScore = gameState.score;
	const bestScore = gameState.bestScore;

	canvasContext.save();
	canvasContext.fillStyle = "white";
	canvasContext.textAlign = "left";
	canvasContext.textBaseline = "top";
	canvasContext.font = `bold ${textSize}px Helvetica`;
	canvasContext.fillText(
		`Your score: ${currentScore}`,
		gameConfig.canvasPadding,
		gameConfig.canvasPadding
	);
	canvasContext.textAlign = "right";
	canvasContext.fillText(
		`Best score: ${bestScore}`,
		gameConfig.canvasWidth - gameConfig.scoreHeaderRightPadding,
		gameConfig.canvasPadding
	);
	canvasContext.restore();
};

/*
Draws the stick, the ball and tiles on the canvas.
Polymorphic call of draw function from Rectangle class is used.
*/
export const renderTilesBallAndStick = (gameState) => {
	const y = gameState.tiles[0].y;
	clearRectangle(0, y, gameConfig.canvasWidth, gameConfig.canvasHeight - y);
	for (let tile of gameState.tiles) {
		if (tile.visible) {
			tile.draw(canvasContext);
		}
	}
	gameState.stick.draw(canvasContext);
	gameState.ball.draw(canvasContext);
};

/*
Clears the content of the canvas which is
contained in the area of rectangle.
*/
const clearRectangle = (x, y, width, height) => {
	canvasContext.clearRect(x, y, width, height);
};

/*
Creates a number of tiles below score section.
Number of rows, types of colors, ... are accessed from
application's configuration file (game-config.js).
*/
const generateTiles = (gameState) => {
	const tiles = [];
	const colors = gameConfig.colors;

	for (let i = 0; i < gameConfig.tileRows; i++) {
		for (let j = 0; j < gameConfig.tileColumns; j++) {
			const x =
				gameConfig.canvasPadding +
				j * (gameConfig.tileWidth + gameConfig.horizontalTileGap);

			const y =
				gameConfig.canvasPadding +
				gameConfig.scoreHeaderTextSize +
				gameConfig.scoreHeaderDownPadding +
				i * (gameConfig.tileHeight + gameConfig.verticalTileGap);

			const tile = new Tile(x, y, colors[i]);
			tiles.push(tile);
		}
	}

	gameState.tiles = tiles;
};

/*
Creates a stick in the bottom of the canvas.
Data about paddings and widths is accessed from
application's configuration file (game-config.js).
*/
const generateStick = (gameState) => {
	const x = (gameConfig.canvasWidth - gameConfig.stickWidth) / 2;
	const y =
		gameConfig.canvasHeight -
		gameConfig.canvasPadding -
		gameConfig.stickHeight;
	gameState.stick = new Stick(x, y);
};

/*
Creates a ball on top of the stick
which will randomly start to move left
or right with upward 45 degree angle.
Data about paddings, widths and speed
is accessed from application's 
configuration file (game-config.js).
*/
const generateBall = (gameState) => {
	const x = (gameConfig.canvasWidth - gameConfig.ballWidth) / 2;
	const y =
		gameConfig.canvasHeight -
		gameConfig.canvasPadding -
		gameConfig.stickHeight -
		gameConfig.ballWidth;
	const speedY = -gameConfig.ballSpeed;
	const speedX = Math.random() < 0.5 ? speedY : -speedY;
	gameState.ball = new Ball(x, y, speedX, speedY);
};
