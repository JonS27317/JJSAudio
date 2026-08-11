class MapleLeaf extends Leaf {
  //leaf position
    // pos = 0;
    
    // diam = 0;  //leaf size
    
    // //leaf falling speed
    // spd = 0
    
    // xDrift = 0;       //leaf drift side to side
    // yDrift = 0;       //leaf floating vertical
    // canMove = false;   //is the leaf on the floor or not
    // //leafRot = 0;      //initial rotation value for each leaf
    
    // leafColorGreen = 0;       //initial leaf color
    // leafColorBrown = 0;       //ending leaf color
    // leafColor = 0;            //current leaf color
    // leafColorRedStep = 0;     //red increment step for transition
    // leafColorGreenStep = 0;   //green increment step for transition
    // leafColorBlueStep = 0;    //blue increment step for transition
    // age = 0;                  //age of leaf to create variations in transition

    // grav = .25;
    // drag = .25;

    // //wind effects
    // windPos = 0;
    // windSpd = 0;
    // windDist = 0;

    constructor(pos, diam, spd, age) {
        super(pos, diam, spd, age);

    }
    
    draw(){
      push();
      translate(this.pos.x, this.pos.y);
      scale(this.diam/40);
      rotate(PI/2);
      rotate(this.pos.z*this.xDrift);
        fill(this.leafColor.x, this.leafColor.y, this.leafColor.z);
        
       beginShape();
  vertex(this.pos.x, this.pos.y);            //this.pos.y of middle spike
  vertex(this.pos.x*0.9, this.pos.y+30);     //canyon to left of middle spike
  vertex(this.pos.x*0.87, this.pos.y+25);    //this.pos.y of left spike
  vertex(this.pos.x*0.87, this.pos.y+150);    //bottom left corner
  vertex(this.pos.x/0.88, this.pos.y+150);    //bottom right corner
  vertex(this.pos.x/0.88, this.pos.y+25);    //this.pos.y of right spike
  vertex(this.pos.x/0.9, this.pos.y+30);     //canyon to right of middle spike
  vertex(this.pos.x, this.pos.y);            //this.pos.y of middle spike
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


};