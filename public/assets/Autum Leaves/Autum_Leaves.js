//array of paricle objects
const partCount = 4000;
let parts = [];
let bounds = 0;
let pos = 0;
let spd = 0;
let leafColorGreen = 0;
let leafColorBrown = 0;
let windowSize = 0;
//let tree = 0;


function setup() {
  createCanvas(windowWidth * 0.95,windowHeight * 0.95);
  windowSize = createVector(width,height);
  bounds = createVector(width, height);

  //create leaf array
  //tree = new Tree (createVector(width/2, height), 2);

  for (let i = 0; i< partCount; i++){

    //create initial location of each leaf
    pos = createVector(random(width), random(height * -.1,height * .2), random(PI/2));

    //create initial speeds of each leaf
    spd = createVector(random(-2.2,2.2), random(.1,1.3));
   
    //create array of leaves
    parts[i] = new Leaf(
      pos,                                //leaf position
      random(5,10),                       //leaf size
      spd,                                // initial leaf speed
      Math.floor(random(-600, 100)),      //leaf age
    );

  noStroke();
}
};

//resize canvas when window is resized
function windowResized() {

  resizeCanvas(windowWidth * .95, windowHeight * .95);
  const windRatio = createVector(width / windowSize.x, height / windowSize.y);

   for (let i = 0; i< partCount; i++){
      parts[i].pos.x *= windRatio.x;
      parts[i].pos.y *= windRatio.y;
   }
windowSize = createVector(width,height);


}

function draw() {
  background(165, 135, 145);
  //tree.draw();
  for (let i = 0; i< partCount; i++) {
    parts[i].move();              //move the leaves
    parts[i].draw();              //draw the leaves
    parts[i].collide(bounds);     //check if the leaves are off screen
    parts[i].windBlows();
    

  };
}
