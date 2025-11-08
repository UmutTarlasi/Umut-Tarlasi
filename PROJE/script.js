const flowerOptions = document.querySelectorAll(".flowerOption");
const flowerSelection = document.getElementById("flowerSelection");
const gardenSection = document.getElementById("gardenSection");
const garden = document.getElementById("garden");
const flowerCountText = document.getElementById("flowerCount");
const usernameInput = document.getElementById("username");
const plantBtn = document.getElementById("plantBtn");
const waterBtn = document.getElementById("waterBtn");

let selectedFlower = null;
let flowerCount = 0;

flowerOptions.forEach(option => {
  option.addEventListener("click", () => {
    selectedFlower = option.getAttribute("data-flower");
    flowerOptions.forEach(f => f.classList.remove("selected"));
    option.classList.add("selected");
    setTimeout(() => {
      flowerSelection.classList.add("hidden");
      gardenSection.classList.remove("hidden");
    }, 800);
  });
});

plantBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  if (!username) { alert("Lütfen ismini yaz 💖"); return; }
  if (!selectedFlower) { alert("Önce bir çiçek seçmelisin 🌸"); return; }

  const positions = [
    { left: "35%", bottom: "55px" },
    { left: "50%", bottom: "60px" },
    { left: "65%", bottom: "55px" }
  ];
  const position = positions[flowerCount % positions.length];

  // Sulama efekti o çiçeğin üstünde başlasın
  startWatering(position);

  setTimeout(() => addFlower(username), 1600);
});

usernameInput.addEventListener("keypress", e => {
  if (e.key === "Enter") { e.preventDefault(); plantBtn.click(); }
});

waterBtn.addEventListener("click", () => startWatering());

function startWatering(targetPosition = null) {
  const can = document.createElement("img");
  can.src = "images/wateringcan.png";
  can.classList.add("miniCan");

  if (targetPosition) {
    can.style.left = targetPosition.left;
    can.style.bottom = `calc(${targetPosition.bottom} + 90px)`; // çiçeğin tam üstü
  } else {
    can.style.left = "50%";
    can.style.bottom = "150px";
  }

  const drop = document.createElement("div");
  drop.classList.add("smallWater");
  can.appendChild(drop);
  garden.appendChild(can);

  setTimeout(() => can.remove(), 3500);
}

function addFlower(username) {
  const flower = document.createElement("img");
  flower.src = selectedFlower;
  flower.classList.add("flower");
  flower.title = username;

  const positions = [
    { left: "35%", bottom: "55px" },
    { left: "50%", bottom: "60px" },
    { left: "65%", bottom: "55px" }
  ];
  const position = positions[flowerCount % positions.length];
  flower.style.left = position.left;
  flower.style.bottom = position.bottom;
  flower.style.transform = "translateX(-50%)";

  flower.classList.add("grow");
  garden.appendChild(flower);

  flowerCount++;
  animateCounter(flowerCountText, flowerCount);
  usernameInput.value = "";
}

function animateCounter(element, newValue) {
  let current = parseInt(element.innerText);
  const increment = newValue > current ? 1 : -1;
  const interval = setInterval(() => {
    current += increment;
    element.innerText = current;
    if (current === newValue) clearInterval(interval);
  }, 40);
}
