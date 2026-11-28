
function setup() {
  createCanvas(windowWidth, windowHeight);
  noFill();
  stroke("#2ca346");
  strokeWeight(2);
}

function draw() {
}

function mousePressed() {
  let size = random(30, 100);

  push();
  translate(mouseX, mouseY);

  let type = floor(random(3));

  if (type == 0) {
    circle(0, 0, size);
  } else if (type == 1) {
    triangle(0, -size/2, -size/2, size/2, size/2, size/2);
  } else {
    rect(-size/2, -size/2, size, size);
  }

  pop();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
