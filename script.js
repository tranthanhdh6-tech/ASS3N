var nameInput = document.getElementById("nameInput");
var positionInput = document.getElementById("positionInput");
var imageInput = document.getElementById("imageInput");
var generateBtn = document.getElementById("generateBtn");
var cardsContainer = document.getElementById("cardsContainer");
var cardCount = document.getElementById("cardCount");
var emptyState = document.getElementById("emptyState");

// CONFIGURATION
var defaultImage =
  "https://preview.redd.it/hi-guys-i-have-a-problem-v0-7t036p40hine1.jpeg?width=640&crop=smart&auto=webp&s=ecb13ac3ff6359e659e0d09a6c027177e50da31d";

// Card counter
var totalCards = 0;

// UTILITY FUNCTIONS
function updateCardCount() {
  // Count all profile cards in the container
  var count = cardsContainer.querySelectorAll(".profile-card").length;
  totalCards = count;

  // Update the displayed count
  cardCount.textContent = count;

  // Toggle empty state visibility
  if (count === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }
}

// CARD CREATION FUNCTION
function createCard(name, position, imageUrl) {
  // Create main card container
  var card = document.createElement("div");
  card.className = "profile-card";

  // Create image container
  var imageContainer = document.createElement("div");
  imageContainer.className = "profile-image-container";

  // Create profile image (hologram)
  var image = document.createElement("img");
  image.className = "profile-image";
  image.src = imageUrl || defaultImage;
  image.alt = name + " - Crew Member Hologram";

  // Handle image load error with fallback
  image.onerror = function () {
    this.src = defaultImage;
  };

  // Append image to container
  imageContainer.appendChild(image);

  // Create name element
  var nameElement = document.createElement("h3");
  nameElement.className = "profile-name";
  nameElement.textContent = name;

  // Create position/rank element
  var positionElement = document.createElement("p");
  positionElement.className = "profile-position";
  positionElement.textContent = position || "Crew Member";

  // Create delete button
  var deleteBtn = document.createElement("button");
  deleteBtn.className = "btn-delete";
  deleteBtn.textContent = "DELETE";

  // Attach delete event handler
  deleteBtn.onclick = function () {
    deleteCard(card);
  };

  // Assemble the card structure
  card.appendChild(imageContainer);
  card.appendChild(nameElement);
  card.appendChild(positionElement);
  card.appendChild(deleteBtn);

  return card;
}

// CARD MANAGEMENT FUNCTIONS
function addCard() {
  // Get trimmed input values
  var name = nameInput.value.trim();
  var position = positionInput.value.trim();
  var imageUrl = imageInput.value.trim();

  // Validation: Name is required
  if (name === "") {
    alert("⚠️ ALERT: Crew name is required for registration!");
    nameInput.focus();
    return;
  }

  // Create the new profile card
  var newCard = createCard(name, position, imageUrl);

  // Append to the cards container
  cardsContainer.appendChild(newCard);

  // Clear all input fields
  nameInput.value = "";
  positionInput.value = "";
  imageInput.value = "";

  // Update the display count
  updateCardCount();

  // Focus on name input for continuous entry
  nameInput.focus();

  // Optional: Play success sound
  playSound("success");
}

function deleteCard(card) {
  // Apply exit animation
  card.style.animation = "cardAppear 0.4s ease-out reverse";
  card.style.opacity = "0";
  card.style.transform = "scale(0.8) translateY(-30px)";

  // Remove element after animation completes
  setTimeout(function () {
    card.remove();
    updateCardCount();
  }, 350);

  // Optional: Play delete sound
  playSound("delete");
}

// EVENT LISTENERS
// Generate button click event
generateBtn.addEventListener("click", addCard);

// Enter key support for all input fields
nameInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addCard();
  }
});

positionInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addCard();
  }
});

imageInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addCard();
  }
});

// INITIALIZATION
// Initialize card count on page load
updateCardCount();

// Log initialization message
console.log("🚀 Team Galaxy Profile Card Generator initialized!");

// MUSIC CONTROL FUNCTIONALITY
var bgMusic = document.getElementById("bgMusic");
var musicToggle = document.getElementById("musicToggle");
var volumeSlider = document.getElementById("volumeSlider");
var volumeText = document.getElementById("volumeText");

// Set initial volume
bgMusic.volume = 0.3;

// Music toggle functionality
var isPlaying = false;

musicToggle.addEventListener("click", function () {
  if (isPlaying) {
    bgMusic.pause();
    musicToggle.classList.add("paused");
    isPlaying = false;
  } else {
    bgMusic.play().catch(function (error) {
      console.log("Audio playback failed:", error);
    });
    musicToggle.classList.remove("paused");
    isPlaying = true;
  }
});

// Volume control
volumeSlider.addEventListener("input", function () {
  var volume = this.value;
  bgMusic.volume = volume / 100;
  volumeText.textContent = volume + "%";
});

// Auto-play music on first user interaction (browsers block auto-play)
var hasInteracted = false;
function autoPlayMusic() {
  if (!hasInteracted) {
    bgMusic.play().catch(function (error) {
      console.log("Auto-play blocked, waiting for user interaction");
    });
    musicToggle.classList.remove("paused");
    isPlaying = true;
    hasInteracted = true;
    document.removeEventListener("click", autoPlayMusic);
  }
}

document.addEventListener("click", autoPlayMusic);
