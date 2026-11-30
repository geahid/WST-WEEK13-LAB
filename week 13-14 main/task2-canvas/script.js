var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");
var btn = document.getElementById("colourBtn");

var colours = ["tomato", "steelblue", "seagreen", "orange", "purple"];
var current = 0;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // rectangle
  ctx.fillStyle = colours[current];
  ctx.fillRect(40, 60, 120, 100);

  // circle
  ctx.beginPath();
  ctx.arc(270, 110, 50, 0, Math.PI * 2);
  ctx.fillStyle = colours[(current + 1) % colours.length];
  ctx.fill();
}

btn.addEventListener("click", function () {
  current = (current + 1) % colours.length;
  draw();
});

draw();
