function setup() {
  createCanvas(600, 400);
  // noLoop(); 
  
  frameRate(30);
}

function draw() {
  background(128); 
  stroke(40); 
  strokeWeight(3); 

  // 배경 삼각형
  noStroke();
  fill(220, 230, 240); 
  triangle(0, 0, 600, 0, 300, 200); 
  fill(240, 230, 220); 
  triangle(600, 0, 600, 400, 300, 200); 
  fill(220, 240, 230); 
  triangle(0, 400, 600, 400, 300, 200); 
  fill(240, 220, 230); 
  triangle(0, 0, 0, 400, 300, 200); 

  stroke(40);
  strokeWeight(3);


  // 중앙 붉은 원
  fill(230, 100, 100); 
  let shakeSize = random(-5, 5); 
  circle(300, 200, 150 + shakeSize);


  // 중앙 사각형  
  // R: 160(고정), G: 240(고정), B: 시간 흐름에 따라 0~255 반복
  fill(160, 240, frameCount % 255); 
  
  rect(300 - 40, 200 - 40, 80, 80);


  // arc
  fill(80, 130, 200); 
  
  let spin = frameCount * 0.05; 
  
  // 기존 각도에 spin 주기
  arc(50, 50, 100, 100, 0 + spin, HALF_PI + spin); 
  arc(600 - 50, 50, 100, 100, HALF_PI + spin, PI + spin); 
  arc(600 - 50, 400 - 50, 100, 100, PI + spin, PI + HALF_PI + spin); 
  arc(50, 400 - 50, 100, 100, PI + HALF_PI + spin, TWO_PI + spin); 


  // 타원
  fill(250, 180, 50); 
  
  // -2에서 2 사이로 랜덤하게 흔듦
  let shakeX = random(-2, 2);
  let shakeY = random(-2, 2);
  
  // 원래 좌표에 랜덤 값을 더해줌
  ellipse(300 + shakeX, 40, 50, 80);        // 위쪽
  ellipse(300 + shakeX, 400 - 40, 50, 80);  // 아래쪽
  ellipse(40, 200 + shakeY, 80, 50);        // 왼쪽
  ellipse(600 - 40, 200 + shakeY, 80, 50);  // 오른쪽
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('과제4', 10);
  }
}