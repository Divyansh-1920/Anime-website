
  
  document.getElementById("searchBar").addEventListener("keyup", function() {
    let input = this.value.toLowerCase();
    let cards = document.querySelectorAll(".anime-card");

    cards.forEach(card => {
      let title = card.querySelector(".card-title").textContent.toLowerCase();
      let description = card.querySelector(".card-text").textContent.toLowerCase();

      if (title.includes(input) || description.includes(input)) {
        card.style.display = "block";  // show card
      } else {
        card.style.display = "none";   // hide card
      }
    });
  });
