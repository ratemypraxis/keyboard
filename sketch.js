function setup() {
  createCanvas(windowWidth, windowHeight);
  //orange color in R, G, B
  background(255, 165, 0);
}

function draw() {
  //will not repeat at 60FPS (great for static drawings)
  noLoop(); 

  // white keys
  fill(255, 0, 255);
  stroke(100);
  rectMode(CENTER)
  rect(50, 50, 30, 100);
  rect(80, 50, 30, 100);
  rect(110, 50, 30, 100);
  rect(140, 50, 30, 100);

  // black keys
  fill(0);
  rect(70, 50, 20, 60);
  rect(100, 50, 20, 60);
  rect(130, 50, 20, 60);
}
