const btn = document.getElementById("pulseBtn");
const msg = document.getElementById("statusMsg");
let clicks = 0;
if (btn && msg) {
  btn.addEventListener("click", () => {
    clicks += 1;
    msg.textContent = "Interactive JS active! Clicked " + clicks + " time(s).";
    console.log("Pulse clicked:", clicks);
  });
}