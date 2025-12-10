function setup() {

  createCanvas(600, 400);
  background(220, 230, 240);
  noLoop();
}
function draw() {

  noStroke();
   const shirtColor = color(207, 226, 0);
 
  fill(shirtColor);
  
  rect(190, 270, 220, 120, 20, 20, 0, 0);

  const skinColor = color(255, 220, 190);
  
  fill(skinColor);
  rect(280, 230, 40, 40);


  
  fill(255, 220, 190);
  ellipse(300, 150, 150, 180);
  
fill(0);  
arc(300, 140, 160, 180, radians(180), radians(0) );
  
fill(255, 220, 190);
  ellipse(215, 150, 20, 30);
  
  fill(255, 220, 190);
  ellipse(385, 150, 20, 30);
  

  noFill();
  stroke(0);
  strokeWeight(5);
  
  arc(260, 150, 20, 10, PI, TWO_PI);
  arc(340, 150, 20, 10, PI, TWO_PI);
  
  fill(0);
  ellipse(260, 160, 10, 10);
  ellipse(340, 160, 10, 10);
  
  stroke(0);
  strokeWeight(2);
  line(300, 165, 290, 180);
  line(290, 180, 300, 185);
 
  noFill();
 stroke(200, 50, 50);
  strokeWeight(4);
 arc(300, 190, 70, 40, 0, PI); 
 }
