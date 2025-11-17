export const generateEventListeners = (gameState, gameCycle) => {
	/*
    Default behavior of key releases are prevented.
    If there is no active game, the release of Space key
    will start a new Atari Breakout game.
    If there is an active Atari Breakout game, the release
    of left or right arrow keys will stop the stick from moving.
    */
	document.addEventListener("keyup", (e) => {
		e.preventDefault();

		if (e.code === "Space" && !gameState.gameOn) {
			gameState.gameOn = true;
			gameCycle();
		} else if (e.code === "ArrowLeft" && gameState.gameOn) {
			gameState.stick.direction = 0;
		} else if (e.code === "ArrowRight" && gameState.gameOn) {
			gameState.stick.direction = 0;
		}
	});

	/*
    Default behavior of key presses are prevented.
    If there is no active game, these events are ignored.
    If there is an active Atari Breakout game, the press of left
    or right arrow keys will set the direction of stick's movement.
    */
	document.addEventListener("keydown", (e) => {
		e.preventDefault();

		if (!gameState.gameOn) {
			return;
		}

		if (e.code === "ArrowLeft") {
			gameState.stick.direction = -1;
		} else if (e.code === "ArrowRight") {
			gameState.stick.direction = 1;
		}
	});
};
