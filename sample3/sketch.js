let xPos;

function setup() {
  createCanvas(600, 400);

  xPos = width / 2; // xPos = 300
}

function draw() {
  background(220, 230, 240);

  // 옷
  noStroke();
  const shirtColor = color(207, 226, 0);
  fill(shirtColor);
  rect(xPos - 110, 270, 220, 120, 20, 20, 0, 0);

  // 목
  const skinColor = color(255, 220, 190);
  fill(skinColor);
  rect(xPos - 20, 230, 40, 40);

  // 얼굴형
  fill(255, 220, 190);
  ellipse(xPos, 150, 150, 180);

  // 머리카락
  fill(0);
  arc(xPos, 140, 160, 180, PI, 0);

  // 양쪽 귀
  fill(255, 220, 190);
  ellipse(xPos - 85, 150, 20, 30); // 왼쪽 귀
  ellipse(xPos + 85, 150, 20, 30); // 오른쪽 귀

  // 마우스 인터랙션
  if (mouseIsPressed) {
    // 마우스를 누르고 있을 때는 감은 눈을 그림
    stroke(0);
    strokeWeight(3);
    line(xPos - 50, 160, xPos - 30, 160);
    line(xPos + 30, 160, xPos + 50, 160);
  } else {
    // 평상시에는 뜬 눈을 그림
    noFill();
    stroke(0);
    strokeWeight(5);
    arc(xPos - 40, 150, 20, 10, PI, TWO_PI); // 왼쪽 눈꺼풀
    arc(xPos + 40, 150, 20, 10, PI, TWO_PI); // 오른쪽 눈꺼풀

    fill(0);
    ellipse(xPos - 40, 160, 10, 10); // 왼쪽 눈동자
    ellipse(xPos + 40, 160, 10, 10); // 오른쪽 눈동자
  }

  // 코
  stroke(0);
  strokeWeight(2);
  line(xPos, 165, xPos - 10, 180);
  line(xPos - 10, 180, xPos, 185);

  // 입
  noFill();
  stroke(200, 50, 50);
  strokeWeight(4);
  arc(xPos, 190, 70, 40, 0, PI);

  // 키보드 인터랙션
  if (keyIsPressed === true) {
    if (keyCode === LEFT_ARROW) {
      xPos = xPos - 3;
    } else if (keyCode === RIGHT_ARROW) {
      xPos = xPos + 3;
    }
  }
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('myCharacter', 10);
  }
}