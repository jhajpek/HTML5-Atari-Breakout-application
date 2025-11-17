import { generateEventListeners } from "./event-listeners.js";
import {
	renderStart,
	renderEnd,
	renderScoreHeader,
	renderTilesBallAndStick,
} from "./canvas-editors.js";
import {
	handleEdgeCollision,
	handleStickCollision,
	handleTileCollision,
} from "./collision-handlers.js";

/*
An object that contains information about
the existance of Atari Breakout game,
current score of the player, player's best
score ever and informations about the postions
of tiles, stick and the ball.
*/
var gameState = {
	gameOn: false,
	score: 0,
	bestScore: Number(localStorage.getItem("bestScore")),
	stick: null,
	ball: null,
	tiles: [],
};

/*
Loops the game, frame ater frame.
Each iteration starts with potential movements
of the stick and the ball.
After that, it is checked whether the ball hit
the edge of the canvas, one of the tiles or did
the player saved the ball from falling down.
If he destroyed every tile or he didn't save the
ball, appropriate message is shown on the canvas.
If none of the above is true, then it is checked
wheter the player overtook high score.
At the end of the loop, new changes to stick, ball
and tiles are shown on the canvas.
*/
const gameCycle = () => {
	gameState.stick.move();
	gameState.ball.move();

	handleEdgeCollision(gameState);
	handleTileCollision(gameState);
	handleStickCollision(gameState);

	if (!gameState.gameOn) {
		renderEnd(gameState);
		return;
	}

	if (gameState.score > gameState.bestScore) {
		gameState.bestScore = gameState.score;
	}

	renderScoreHeader(gameState);
	renderTilesBallAndStick(gameState);

	requestAnimationFrame(gameCycle);
};

/*
These two function calls are only made once -
on the load of the window.
In that moment, it is necessary to generate all
of the rectangles and to enable keyboard events.
*/
renderStart(gameState);
generateEventListeners(gameState, gameCycle);
