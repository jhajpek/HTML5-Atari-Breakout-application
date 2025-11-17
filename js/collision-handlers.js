import gameConfig from "./game-config.js";

/*
Reflects the ball off of the edge of canvas if the
ball hit the left, right or top edge of the canvas.
*/
export const handleEdgeCollision = (gameState) => {
	let ball = gameState.ball;

	if (ball.x === 0 || ball.x + ball.width === gameConfig.canvasWidth) {
		ball.speedX = -ball.speedX;
	}

	if (ball.y === 0) {
		ball.speedY = -ball.speedY;
	}
};

/*
Iterates over the tiles and filters the visible ones.
If the ball made a contact with a tile, the ball is
reflected off of the tile and the tile is destroyed.
Reflecting is possible on the vertical and on the
horizontal edges of tiles and this classification
is the main part of this function.
The function updates player's current score.
If player destroys the last tile, the game is over.
*/
export const handleTileCollision = (gameState) => {
	let ball = gameState.ball;

	for (let tile of gameState.tiles) {
		if (!tile.visible) {
			continue;
		}

		if (
			ball.x + ball.width > tile.x &&
			ball.x < tile.x + tile.width &&
			ball.y + ball.height > tile.y &&
			ball.y < tile.y + tile.height
		) {
			tile.visible = false;
			gameState.score = gameState.score + 1;

			if (gameState.score === gameConfig.numberOfTiles) {
				gameState.gameOn = false;
				return;
			}

			const overlapLeft = ball.x + ball.width - tile.x;
			const overlapRight = tile.x + tile.width - ball.x;
			const overlapUp = ball.y + ball.height - tile.y;
			const overlapDown = tile.y + tile.height - ball.y;

			const minOverlap = Math.min(
				overlapLeft,
				overlapRight,
				overlapUp,
				overlapDown
			);

			if (minOverlap === overlapLeft || minOverlap === overlapRight) {
				if (tile.y >= ball.y && tile.y <= ball.y + ball.height) {
					if (Math.abs(ball.speedX) === gameConfig.ballSpeed) {
						ball.speedX = -2.0 * ball.speedX;
					} else {
						ball.speedX = -ball.speedX / 2.0;
					}
				} else if (
					tile.y + tile.height >= ball.y &&
					tile.y + tile.height <= ball.y + ball.height
				) {
					if (Math.abs(ball.speedX) === gameConfig.ballSpeed) {
						ball.speedX = -2.0 * ball.speedX;
					} else {
						ball.speedX = -ball.speedX / 2.0;
					}
				} else {
					ball.speedX = -ball.speedX;
				}
			} else {
				if (tile.x >= ball.x && tile.x <= ball.x + ball.width) {
					if (Math.abs(ball.speedY) === gameConfig.ballSpeed) {
						ball.speedY = -2.0 * ball.speedY;
					} else {
						ball.speedY = -ball.speedY / 2.0;
					}
				} else if (
					tile.x + tile.width >= ball.x &&
					tile.x + tile.width <= ball.x + ball.width
				) {
					if (Math.abs(ball.speedY) === gameConfig.ballSpeed) {
						ball.speedY = -2.0 * ball.speedY;
					} else {
						ball.speedY = -ball.speedY / 2.0;
					}
				} else {
					ball.speedY = -ball.speedY;
				}
			}

			return;
		}
	}
};

/*
Reflects the ball off of the top edge of the stick only.
If the ball hits the side of the stick or the player
misses out to catch the ball, the game is over.
*/
export const handleStickCollision = (gameState) => {
	if (!gameState.gameOn) {
		return;
	}

	let ball = gameState.ball;
	let stick = gameState.stick;

	if (
		ball.x + ball.width >= stick.x &&
		ball.x <= stick.x + stick.width &&
		ball.y + ball.height >= stick.y &&
		ball.y < stick.y + stick.height
	) {
		const overlapLeft = ball.x + ball.width - stick.x;
		const overlapRight = stick.x + stick.width - ball.x;
		const overlapUp = ball.y + ball.height - stick.y;
		const overlapDown = stick.y + stick.height - ball.y;

		const minOverlap = Math.min(
			overlapLeft,
			overlapRight,
			overlapUp,
			overlapDown
		);

		if (minOverlap === overlapUp) {
			ball.speedY = -ball.speedY;
		} else {
			gameState.gameOn = false;
		}
	}

	if (ball.y >= gameConfig.canvasHeight) {
		gameState.gameOn = false;
	}
};
