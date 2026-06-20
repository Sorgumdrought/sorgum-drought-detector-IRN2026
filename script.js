const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const inputSize = 640;

document.getElementById("imageInput").onchange = (e) => {
  const img = new Image();
  img.src = URL.createObjectURL(e.target.files[0]);

  img.onload = () => {
    canvas.width = inputSize;
    canvas.height = inputSize;
    ctx.drawImage(img, 0, 0, inputSize, inputSize);
  };
};

function drawBox(x, y, w, h, color, label) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);

  ctx.fillStyle = color;
  ctx.fillRect(x, y - 20, 140, 20);

  ctx.fillStyle = "white";
  ctx.fillText(label, x + 5, y - 5);
}

function runDetection() {
  // 🔥 Sorgum Drought Detector (nanti diganti YOLO output)

  drawBox(100, 120, 200, 150, "blue", "Sehat");
  drawBox(350, 200, 180, 160, "yellow", "Kering Sedang");
  drawBox(200, 400, 220, 180, "red", "Kering Berat");

  document.getElementById("status").innerText =
    "Detection finished (demo mode)";
}