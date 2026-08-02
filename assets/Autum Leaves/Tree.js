
class Tree { //leaf position
    pos = 0;
    levels = 0;
    //Trunk
    //limb
    //branch
    //twigs
    //leaves
    treeBranches = [];
    stickStart = 0;
    stickEnd = 0;


    constructor(pos, levels) {
        this.pos = pos;
        this.stickStart=pos;
        this.levels = levels;
        this.treeBranches = [];
        
        for (let k= 0; k > 2; k++) {
            // this.stickEnd = createVector (this.pos.x + randomGaussian(0, 10), this. pos.y - random(100,200));
            // treeBranches[i] = new TreeBranches(this.stickStart, this.stickEnd);
            // this.stickStart = this.stickEnd;
            console.log('making the sticks');
          }
        console.log('In Tree') 
    };
    
    //
    draw() {
        this.stickStart = this.pos;
        // for (i = 0; i < this.levels; i++) {
        strokeWeight(20);
        stroke(0,0,0,255);
            //this.stickEnd = createVector (this.pos.x + randomGaussian(0, 10), this. pos.y - random(100,200));
            for (let i= 0; i > 2; i++) {
            line(this.treeBranch[i].branchStart.x, this.treeBranch[i].branchStart.y, this.treeBranch[i].branchEnd.x, this.treeBranch[i].branchEnd.y);
            
            }
            
            //line(width/2, 0, width/2, height);
        // }


    }
    
};