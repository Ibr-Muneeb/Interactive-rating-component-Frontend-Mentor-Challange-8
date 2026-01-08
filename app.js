const values = {
    1: "You selected 1 out of 5",
    2: "You selected 2 out of 5",
    3: "You selected 3 out of 5",
    4: "You selected 4 out of 5",
    5: "You selected 5 out of 5"
};

function changeClass(clicked_id) {
  const element = document.getElementById(clicked_id);
  const currentSelected = document.querySelector('.selectedRating');

  if (currentSelected) {
     currentSelected.classList.remove("selectedRating"); 
     currentSelected.classList.add("rating");
  }

  if (element) {
    element.classList.remove("rating");
    element.classList.add("selectedRating");
  }
}

function ratingValue(num) {
  const selectedText = values[num];
  const outputElement = document.getElementById("outputArea");

  if (outputElement && selectedText) {
    outputElement.textContent = selectedText;
  }
}

function thankYouPage() {
  const ratingElement = document.getElementById("ratingState"); 
  const thankYouElement = document.getElementById("thankState");
  ratingElement.style.display = "none";
  thankYouElement.style.display = "flex";
}
