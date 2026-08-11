

class Leaf {
  //leaf position
    pos = 0;
    
    diam = 0;  //leaf size
    
    //leaf falling speed
    spd = 0
    
    xDrift = 0;       //leaf drift side to side
    yDrift = 0;       //leaf floating vertical
    canMove = false;   //is the leaf on the floor or not
    //leafRot = 0;      //initial rotation value for each leaf
    
    leafColorGreen = 0;       //initial leaf color
    leafColorBrown = 0;       //ending leaf color
    leafColor = 0;            //current leaf color
    leafColorRedStep = 0;     //red increment step for transition
    leafColorGreenStep = 0;   //green increment step for transition
    leafColorBlueStep = 0;    //blue increment step for transition
    age = 0;                  //age of leaf to create variations in transition

    grav = .25;
    drag = .25;

    //wind effects
    windPos = 0;
    windSpd = 0;
    windDist = 0;

    constructor(pos, diam, spd, age) {
        this.pos = pos;         //leaf position
        this.diam = diam;       //leaf size
        this.spd = spd;         //initial leaf speed

        //initial and final leaf colors
        this.leafColorGreen = createVector(random(25), random(200,255), 
            random(100,150));
        this.leafColorBrown = createVector(random(90,220), random(25,125), 
            random(10,25));

            //start leaf as the initial green color
        this.leafColor = this.leafColorGreen;

        //create age for leaves so they fall at different times
        this.age = age;

        //calculate color steps to transition from green to fall colors
        this.leafColorRedStep = (this.leafColorGreen.x - this.leafColorBrown.x)/120;
        this.leafColorGreenStep = (this.leafColorGreen.y - this.leafColorBrown.y)/120;
        this.leafColorBlueStep = (this.leafColorGreen.z - this.leafColorBrown.z)/120;
        
        //create motion that moves side to side and floats like a leaf
        this.xDrift = 1;
        this.yDrift = 1;
        
        //wind attributes
        this.windPos = createVector(width*2, height *2);
        this.windSpd = 1;
        this.windDist = 0;

    }
    
    //method
    move() {
      
      if (this.canMove == true){
          if (this.age > 420) { 
              this.pos.y += this.spd.y * random(.8, 1.2);
              this.xDrift = Math.sin(this.age*(Math.PI/90));
              this.yDrift = Math.abs((Math.sin(this.age*(Math.PI/180)))/3);
        
        this.pos.x += this.spd.x + this.xDrift * random(.5, 1.5);

          if (this.xDrift > .5 ) {
               this.pos.y += this.yDrift * random(.5,1.2);
           } else if (this.xDrift > 0) {
              this.pos.y -= this.yDrift * random(.5,1.2);
           } else if (this.xDrift < -.5) {
               this.pos.y += this.yDrift * random(.5,1.2);
           } else if (this.xDrift < 0) {
          this.pos.y -= this.yDrift * random(.5,1.2);
           }
        
           if (this.spd.y <0 && this.windDist > 100) {
            this.spd.y += this.grav;
           } else if (this.spd.y > 3 && this.windDist >100) {
            this.spd.y -= this.grav;
           }

           if (this.spd.x < -1 && this.windDist >100) {
            this.spd.x += this.drag;
           } else if (this.spd.y > 1 && this.windDist > 100) {
            this.spd.x -= this.drag;
           }

        }
    }
  }

    draw(){
      push();
      translate(this.pos.x, this.pos.y);
      scale(this.diam/40);
      rotate(PI/2);
      rotate(this.pos.z*this.xDrift);
        fill(this.leafColor.x, this.leafColor.y, this.leafColor.z);
        
      beginShape();
        curveVertex(0, -100); // Top tip
        curveVertex(0, -100);
        curveVertex(30, -50);
        curveVertex(0, 0); // Bottom stem
        curveVertex(-30, -50);
        curveVertex(0, -100); // Back to top
        curveVertex(0, -100);
      endShape();

        //age the leaf by one frame
        this.age ++;

        //turn the leaf brown if it is over the age of 320 frames
        if (this.age > 320 && this.age < 440) {
          this.canMove = true;  //allow leaf to move in breeze if turning brown
          this.leafColor.x -= this.leafColorRedStep;
          this.leafColor.y -= this.leafColorGreenStep;
          this.leafColor.z -= this.leafColorBlueStep;
        }
      pop()
    }

    //test if the leaf is moving off screen
    collide(bounds) {
    if (this.pos.y > bounds.y-this.diam/2) {
      this.pos.y = bounds.y - this.diam/2;
      this.canMove = false;
  } 
}
//Wind created based of mouse movements.
    windBlows() {

      //calculate leaf distance to mouse
        this.windDist = Math.sqrt(Math.abs((this.pos.x - this.windPos.x)*(this.pos.x - this.windPos.x) + 
          (this.pos.y - this.windPos.y)*(this.pos.y - this.windPos.y)));
        if (mouseX == 0 && mouseY == 0) {
          this.windPos = createVector(width*2, height *2)
        } else {
          this.windPos = createVector(mouseX, mouseY);
        };
          
        this.windSpd = createVector((mouseX - pmouseX)*.01, (mouseY-pmouseY)*.01);
        
  
    if(this.windDist < 100) {
      //console.log(this.windDist);
      if(this.canMove){
      this.spd.y += this.windSpd.y;
      this.spd.x += this.windSpd.x;
      };
      
      this.pos.z += random(-.2, .2);
      this.canMove = true;
    };
  };

  //resize canvas when window is resized
// function windowResized() {

//   // resizeCanvas(windowWidth * .95, windowHeight * .95);
//   const windRatio = createVector(width / windowSize.x, height / windowSize.y);

//    for (let i = 0; i< partCount; i++){
//       part[i].pos.x *= windRatio.x;
//       part[i].pos.y *= windRatio.y;
//    }
// windowSize = createVector(width,height);


// }

};