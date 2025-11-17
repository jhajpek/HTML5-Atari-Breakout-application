const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const CANVAS_PADDING = 20;

const SCORE_HEADER_RIGHT_PADDING = 100;
const SCORE_HEADER_TEXT_SIZE = 20;
const SCORE_HEADER_DOWN_PADDING = 40;

const START_TITLE_TEXT_SIZE = 36;
const START_SUBTITLE_TEXT_SIZE = 18;
const START_TEXT_GAP = 10;
const END_TITLE_TEXT_SIZE = 40;

const TILE_ROWS = 5;
const TILE_COLUMNS = 10;
const NUMBER_OF_TILES = TILE_ROWS * TILE_COLUMNS;

const HORIZONTAL_TILE_GAP = 30;
const VERTICAL_TILE_GAP = 15;

const TILE_WIDTH =
	(CANVAS_WIDTH -
		(TILE_COLUMNS - 1) * HORIZONTAL_TILE_GAP -
		2 * CANVAS_PADDING) /
	TILE_COLUMNS;
const TILE_HEIGHT = 30;
const TILE_COLORS = [
	"rgb(153, 51, 0)",
	"rgb(255, 0, 0)",
	"rgb(255, 153, 204)",
	"rgb(0, 255, 0)",
	"rgb(255, 255, 153)",
];
const TILE_SHADE_PARAMETER = 10;

const STICK_WIDTH = 100;
const STICK_HEIGHT = 20;
const STICK_SPEED = 5;

const BALL_WIDTH = 20;
const BALL_SPEED = 1;

/*
Object that contains most of the constant values
used across the application.
Most of these are demanded to be exactly as it
says in the text of the task.
The names of these constants are self-explanatory.
*/
export default {
	canvasWidth: CANVAS_WIDTH,
	canvasHeight: CANVAS_HEIGHT,
	canvasPadding: CANVAS_PADDING,
	scoreHeaderRightPadding: SCORE_HEADER_RIGHT_PADDING,
	scoreHeaderTextSize: SCORE_HEADER_TEXT_SIZE,
	scoreHeaderDownPadding: SCORE_HEADER_DOWN_PADDING,
	startTitleTextSize: START_TITLE_TEXT_SIZE,
	startSubtitleTextSize: START_SUBTITLE_TEXT_SIZE,
	startTextGap: START_TEXT_GAP,
	endTitleTextSize: END_TITLE_TEXT_SIZE,
	tileRows: TILE_ROWS,
	tileColumns: TILE_COLUMNS,
	numberOfTiles: NUMBER_OF_TILES,
	horizontalTileGap: HORIZONTAL_TILE_GAP,
	verticalTileGap: VERTICAL_TILE_GAP,
	tileWidth: TILE_WIDTH,
	tileHeight: TILE_HEIGHT,
	colors: TILE_COLORS,
	shadeParameter: TILE_SHADE_PARAMETER,
	stickWidth: STICK_WIDTH,
	stickHeight: STICK_HEIGHT,
	stickSpeed: STICK_SPEED,
	ballWidth: BALL_WIDTH,
	ballSpeed: BALL_SPEED,
};
