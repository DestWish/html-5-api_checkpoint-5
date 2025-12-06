const audio = document.getElementById("audioPlayer");

function playAudio() { audio.play(); }
function pauseAudio() { audio.pause(); }
function changeVolume(val) { audio.volume = val; }

const video = document.getElementById("videoPlayer");

function playVideo() { video.play(); }
function pauseVideo() { video.pause(); }

const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
let x = 50, y = 100, dx = 2;
let speed = 5;

document.getElementById("speedControl").addEventListener("input", (e)=>{
  speed = Number(e.target.value);
});

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.beginPath();
  ctx.arc(x, y, 20, 0, Math.PI*2);
  ctx.fillStyle = "red";
  ctx.fill();
  ctx.closePath();

  x += dx * speed / 5;
  if(x > canvas.width-20 || x < 20) dx = -dx;

  requestAnimationFrame(animate);
}
animate();

const imgCanvas = document.getElementById("imgCanvas");
const imgCtx = imgCanvas.getContext("2d");
let uploadedImg = new Image();

document.getElementById("imgUpload").addEventListener("change", (e)=>{
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    uploadedImg.src = evt.target.result;
    uploadedImg.onload = () => {
      imgCtx.clearRect(0,0,imgCanvas.width,imgCanvas.height);
      imgCtx.drawImage(uploadedImg, 0, 0, imgCanvas.width, imgCanvas.height);
    };
  };
  reader.readAsDataURL(file);
});

document.getElementById("filterSelect").addEventListener("change", (e)=>{
  imgCtx.clearRect(0,0,imgCanvas.width,imgCanvas.height);
  imgCtx.filter = e.target.value;
  imgCtx.drawImage(uploadedImg, 0, 0, imgCanvas.width, imgCanvas.height);
  imgCtx.filter = "none";
});

function saveImage() {
  const link = document.createElement("a");
  link.download = "image.png";
  link.href = imgCanvas.toDataURL();
  link.click();
}
