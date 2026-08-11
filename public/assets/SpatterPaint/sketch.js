//p5 Spatter paint example

//create variables for radius, color, and dot location
var rad, radMin, radMax;
var r,g,b;
var x,y, x1, y1;

//sets the spread of each grouping of spatters in the painting
var dotSpread

//create off screen buffer and image variable
var pg;
let imgStarry;
let imgScream;
let imgYoda;
let imgSb;
let imgJJS;
let bgImg;

//pause and reload button
var isPaused;
var pauseButton;
var reloadButton;
var restartButton;
var pictureSel;
var selectedLogo;
 
  function preload() {
    imgStarry = loadImage('./assets/starry.jpg');
    imgScream = loadImage('./assets/scream.jpg');
    imgYoda= loadImage('./assets/Yoda.png');
    imgSb = loadImage('./assets/sb_logo.png');
    imgJJS = loadImage('./assets/JJSAudio_logo.jpg');
    bgImg = loadImage('./assets/bgimage.png')
  }
  

function setup() {
  createCanvas(350,350);
  background(0);
  noStroke();
  pg = createGraphics(400,400);
  image(bgImg, 0, 0, 400, 400);
  pg.image(imgStarry, 0 ,0, 400,400);
  radMin = 15;
  radMax = radMin * 2;
  dotSpread = 2;
  
  //pause button
  isPaused = false;
  pauseButton = createButton('Pause');
  pauseButton.position(10,410);
  pauseButton.mousePressed(togglePlay);

  //reload button
  reloadButton = createButton('Reload');
  reloadButton.position (80, 410);
  reloadButton.mousePressed(reloadPage);

  //restart button
  restartButton = createButton('Restart Painting');
  restartButton.position(160, 410);
  restartButton.mousePressed(restartDrawing);

  //dropdown menu
  pictureSel = createSelect();
  pictureSel.position(300, 410);
  pictureSel.option('Starry Night');
  pictureSel.option('The Scream');
  pictureSel.option('Yoda');
  pictureSel.option('Starbucks');
  pictureSel.option('JJS Audio');
  pictureSel.changed(bgSelect); //function to call when new selection is made

}

function draw() {
//set area for spatter
  x = randomGaussian(200, 70);
  y = randomGaussian(200, 70);

  //halves the minimum radius value every 4 seconds
  if (frameCount % 60 == 0 && radMin > 2) {
    radMin = radMin/1.2;
    radMax = radMin * 3; 
    }; //else if(radMin < 3) {
  //  // print('minimum dot size reached!');
  // }

  for (var i = 0; i < 10; i++) {
    
    //offsets the spatter from x,y
    x1 = x + floor(random((-(radMax * dotSpread)),radMax * dotSpread));
    y1 = y + floor(random((-(radMax * dotSpread)),radMax * dotSpread));

  let c = pg.get(x1,y1);
  rad = floor(random(radMin,radMax));
  fill(c);
  circle(x1, y1, rad);
  };
  
};

function togglePlay() {
  if (isPaused) {
    loop(); //Resume Drawing
    pauseButton.html('Pause'); //update button text
    isPaused = false;
  } else {
    noLoop(); //Freeze drawing
    pauseButton.html('Play'); //Update button text
    isPaused = true;
  }
};

function reloadPage() {
  window.location.reload();
};

function restartDrawing() {
  background(0);
  radMin = 15;
  radMax = radMin * 2;
};

// pictureSel.option('Starry Night');
//   pictureSel.option('The Scream');
//   pictureSel.option('Yoda');
//   pictureSel.option('Starbucks');
//   pictureSel.option('JJS Audio');

function bgSelect () {
  selectedLogo = pictureSel.value();

  if (selectedLogo == 'Starry Night') {
    pg.background(255);  //reset buffer to black
    pg.image(imgStarry, 0, 0, 400, 400); //load new image into buffer
    image(bgImg, 0, 0, 400, 400) //redraw bg image on canvas
    restartDrawing();  //reset values to the beginning
  } else if (selectedLogo == 'The Scream') {
    pg.background(255);  //reset buffer to black
    pg.image(imgScream, 0, 0, 400, 400); //load new image into buffer
    image(bgImg, 0, 0, 400, 400) //redraw bg image on canvas
    restartDrawing();  //reset values to the beginning
  } else if (selectedLogo == 'Yoda') {
    pg.background(255);  //reset buffer to black
    pg.image(imgYoda, 0, 0, 400, 400); //load new image into buffer
    image(bgImg, 0, 0, 400, 400) //redraw bg image on canvas
    restartDrawing();  //reset values to the beginning
  }  else if (selectedLogo == 'Starbucks') {
    pg.background(255);  //reset buffer to black
    pg.image(imgSb, 0, 0, 400, 400); //load new image into buffer
    image(bgImg, 0, 0, 400, 400) //redraw bg image on canvas
    restartDrawing();  //reset values to the beginning
  } else  {
    pg.background(255);  //reset buffer to black
    pg.image(imgJJS, 0, 0, 400, 400); //load new image into buffer
    image(bgImg, 0, 0, 400, 400) //redraw bg image on canvas
    restartDrawing();  //reset values to the beginning
  } 
};