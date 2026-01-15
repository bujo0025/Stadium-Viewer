// DOM Elements
const teamList = document.getElementById("team-list");
const stadiumName = document.getElementById("stadium-name");
const stadiumImage = document.getElementById("stadium-image");
const leagueSelect = document.getElementById("league-select");
const divisionSelect = document.getElementById("division-select");

// League logos
const leagueLogos = {
  AL: "https://content.sportslogos.net/logos/53/488/full/_american_league_logo_primary_dark_2019_sportslogosnet-3990.png",
  NL: "https://www.trucolor.net/wp-content/uploads/NationalLeague_BNR0101a_2019-9999_SOLCOA_SRGB.png"
};

// Teams organized by division
const teamsData = {
  AL: {
    "AL East": [
      { name: "New York Yankees", stadium: "Yankee Stadium", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/33118ab004_texas_rangers-16_9.jpg?width=1320&height=746&fit=crop&format=pjpg&auto=webp" },
      { name: "Boston Red Sox", stadium: "Fenway Park", image: "https://img.mlbstatic.com/mlb-images/image/upload/t_16x9/t_w2208/mlb/y9fpi5emkuugjiyzd6wl" },
      { name: "Tampa Bay Rays", stadium: "Tropicana Field", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/gty-165269756-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "Toronto Blue Jays", stadium: "Rogers Centre", image: "https://populous.com/uploads/2023/04/GettyImages-1379363719-Do-not-use-after-31MAR2025.jpg" },
      { name: "Baltimore Orioles", stadium: "Oriole Park at Camden Yards", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/ap-travel-trip-baseball-parks-16_9.jpg?width=1320&height=746&fit=crop&format=pjpg&auto=webp" }
    ],
    "AL Central": [
      { name: "Chicago White Sox", stadium: "Guaranteed Rate Field", image: "https://www.usatoday.com/gcdn/-mm-/de401e86b175fc575f731245e845e373f83bd1d3/c=192-204-2802-1681/local/-/media/USATODAY/USATODAY/2013/04/15/gty-165195590.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "Cleveland Guardians", stadium: "Progressive Field", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/indians-16_9.jpg?width=1320&height=746&fit=crop&format=pjpg&auto=webp" },
      { name: "Detroit Tigers", stadium: "Comerica Park", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/usp-mlb_-alcs-texas-rangers-at-detroit-tigers-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "Kansas City Royals", stadium: "Kauffman Stadium", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/usp-mlb_-minnesota-twins-at-kansas-city-royals-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "Minnesota Twins", stadium: "Target Field", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/usp-mlb_-philadelphia-phillies-at-minnesota-twins-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" }
    ],
    "AL West": [
      { name: "Houston Astros", stadium: "Minute Maid Park", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/usp-mlb_-texas-rangers-at-houston-astros-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "Los Angeles Angels", stadium: "Angel Stadium", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/usp-mlb_-all-star-game-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "Oakland Athletics", stadium: "RingCentral Coliseum", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/sw26-main-10-16_9.jpg?width=1320&height=746&fit=crop&format=pjpg&auto=webp" },
      { name: "Seattle Mariners", stadium: "T-Mobile Park", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/gty-166102813-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "Texas Rangers", stadium: "Globe Life Field", image: "https://www.usatoday.com/gcdn/presto/2022/05/24/USAT/4b1cefe0-0c12-41bf-b9cf-b233c8319864-USATSI_18067882.jpg?crop=5255,3420,x0,y0&width=1320&height=860&format=pjpg&auto=webp" }
    ]
  },
  NL: {
    "NL East": [
      { name: "Atlanta Braves", stadium: "Truist Park", image: "https://www.ballparksofbaseball.com/wp-content/uploads/2016/04/truist21main2-scaled.jpg" },
      { name: "Miami Marlins", stadium: "LoanDepot Park", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/gty-142427127-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "New York Mets", stadium: "Citi Field", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/gty-117977284-16_9.jpg?width=1320&height=746&fit=crop&format=pjpg&auto=webp" },
      { name: "Philadelphia Phillies", stadium: "Citizens Bank Park", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/usp-mlb_-kansas-city-royals-at-philadelphia-philli-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "Washington Nationals", stadium: "Nationals Park", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/usp-mlb_-miami-marlins-at-washington-nationals-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" }
    ],
    "NL Central": [
      { name: "Chicago Cubs", stadium: "Wrigley Field", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/xxx-dsc_0482-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "Cincinnati Reds", stadium: "Great American Ball Park", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/23751al013_arizona_diamo-16_9.jpg?width=1320&height=746&fit=crop&format=pjpg&auto=webp" },
      { name: "Milwaukee Brewers", stadium: "American Family Field", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/gty-165190996-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "Pittsburgh Pirates", stadium: "PNC Park", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/ap-cubs-pirates-baseball-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "St. Louis Cardinals", stadium: "Busch Stadium", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/gty-166077549-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" }
    ],
    "NL West": [
      { name: "Arizona Diamondbacks", stadium: "Chase Field", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/gty-166183229-16_9.jpg?width=1320&height=746&fit=crop&format=pjpg&auto=webp" },
      { name: "Colorado Rockies", stadium: "Coors Field", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/gty-165769914-16_9.jpg?width=1320&height=746&fit=crop&format=pjpg&auto=webp" },
      { name: "Los Angeles Dodgers", stadium: "Dodger Stadium", image: "https://img.mlbstatic.com/mlb-images/image/private/t_16x9/t_w2208/mlb/ihqtqmjae9cbhwf2fq7c.jpg" },
      { name: "San Diego Padres", stadium: "Petco Park", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/usp-mlb_-los-angeles-dodgers-at-san-diego-padres-16_9.jpg?width=1320&height=748&fit=crop&format=pjpg&auto=webp" },
      { name: "San Francisco Giants", stadium: "Oracle Park", image: "https://www.usatoday.com/gcdn/media/USATODAY/USATODAY/2013/04/15/gty-165716601-16_9.jpg?width=1320&height=746&fit=crop&format=pjpg&auto=webp" }
    ]
  }
};


function showLeagueLogo() {
  const league = leagueSelect.value || "AL"; // default to AL if none selected
  stadiumName.textContent = league === "AL" ? "American League" : "National League";
  stadiumImage.src = leagueLogos[league];
  stadiumImage.alt = league === "AL" ? "American League Logo" : "National League Logo";
}

function updateDivisions() {
  const league = leagueSelect.value;
  divisionSelect.innerHTML = '<option value="">Select Division</option>';
  if (teamsData[league]) {
    Object.keys(teamsData[league]).forEach(division => {
      const option = document.createElement("option");
      option.value = division;
      option.textContent = division;
      divisionSelect.appendChild(option);
    });
  }
  if (league === "NL") {
    document.body.classList.remove("black-gold");
    document.body.classList.add("cream-theme");
  } else {
    document.body.classList.remove("cream-theme");
    document.body.classList.add("black-gold");
  }  
  teamList.innerHTML = "";
  showLeagueLogo();
}


function updateTeams() {
  const league = leagueSelect.value;
  const division = divisionSelect.value;
  teamList.innerHTML = "";

  if (!division) {
    showLeagueLogo();
    return;
  }

  stadiumName.textContent = "Select a Team";
  stadiumImage.src = leagueLogos[league];
  stadiumImage.alt = league === "AL" ? "American League Logo" : "National League Logo";

  if (teamsData[league][division]) {
    teamsData[league][division].forEach(team => {
      const li = document.createElement("li");
      li.textContent = team.name;
      li.addEventListener("click", () => showStadium(team));
      teamList.appendChild(li);
    });
  }
}

// Shows selected stadium
function showStadium(team) {
  stadiumName.textContent = team.stadium;
  stadiumImage.src = team.image;
  stadiumImage.alt = team.stadium;
}

// Event listeners
leagueSelect.addEventListener("change", () => updateDivisions());
divisionSelect.addEventListener("change", () => updateTeams());

// Initialize default state
document.addEventListener("DOMContentLoaded", () => {
  if (!leagueSelect.value) leagueSelect.value = "AL"; // default to AL
  updateDivisions();
});

// --- Fullscreen Modal with Navigation ---
const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const modalClose = document.getElementById("modal-close");
const modalPrev = document.getElementById("modal-prev");
const modalNext = document.getElementById("modal-next");

let currentImages = [];
let currentIndex = 0;

// Function to open modal with animation
function openModal(images, index) {
  currentImages = images;
  currentIndex = index;
  modalImg.src = currentImages[currentIndex].image;
  modalImg.alt = currentImages[currentIndex].stadium;
  modal.style.display = "block";
  setTimeout(() => modal.classList.add("show"), 10);
}

// Close modal
function closeModal() {
  modal.classList.remove("show");
  setTimeout(() => (modal.style.display = "none"), 300);
}

// Navigate images
function showNextImage() {
  currentIndex = (currentIndex + 1) % currentImages.length;
  updateModalImage();
}

function showPrevImage() {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  updateModalImage();
}

function updateModalImage() {
  modalImg.style.opacity = 0;
  setTimeout(() => {
    modalImg.src = currentImages[currentIndex].image;
    modalImg.alt = currentImages[currentIndex].stadium;
    modalImg.style.opacity = 1;
  }, 200);
}

// Event listeners for modal
modalClose.onclick = closeModal;
modalNext.onclick = showNextImage;
modalPrev.onclick = showPrevImage;

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (modal.style.display === "block") {
    if (e.key === "ArrowRight") showNextImage();
    if (e.key === "ArrowLeft") showPrevImage();
    if (e.key === "Escape") closeModal();
  }
});

// Modify showStadium to add modal trigger
function showStadium(team) {
  stadiumName.textContent = team.stadium;
  stadiumImage.src = team.image;
  stadiumImage.alt = team.stadium;

  // Find all images in current division for navigation
  const league = leagueSelect.value;
  const division = divisionSelect.value;
  const teams = teamsData[league][division];
  const index = teams.findIndex((t) => t.name === team.name);

  stadiumImage.onclick = () => openModal(teams, index);
}
