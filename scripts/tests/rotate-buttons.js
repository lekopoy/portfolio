const button1 = document.getElementById("test");
const rect = button1.getBoundingClientRect();

const button2 = document.getElementById("test2");

const capRot = 25;
const perspectiveValue = 100;

document.addEventListener('mousemove', (e) => {
  const x = e.clientX;
  const y = e.clientY;

  if (!(rect.left <= x && x <= rect.right && rect.top <= y && y <= rect.bottom)) {
    button1.style.transform = `rotateX(${0}deg) rotateY(${0}deg)`;
    return;
  } 

  xRel = x - rect.left;
  yRel = y - rect.top;

  xNorm = xRel / 80;
  yNorm = yRel / 80;

  xCen = (xNorm * 2) -1;
  yCen = (yNorm * 2) - 1;

  if (yCen < 0) yCen *= -1;

  targetX = yCen * capRot;
  targetY = xCen * capRot;

  button1.style.transform = `perspective(${perspectiveValue}px) rotateX(${targetX}deg) rotateY(${targetY}deg)`;
});