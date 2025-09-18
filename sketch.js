function setup() {
  createCanvas(500, 500);
   background("yellow");
}
function draw() {
  // Style the point.
  if (mouseIsPressed === true) {
    fill(0);
  } else {
    fill(255);
  }
 
  point(mouseX, mouseY);
  strokeWeight(20);
}