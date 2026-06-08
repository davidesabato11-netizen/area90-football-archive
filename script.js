const products = {
  "Striped Home 95": {
    text: "Maglia con righe verticali e fit boxy, ideale come pezzo centrale di una parete kit o per styling oversize.",
    era: "1994-1997",
    condition: "Ottimo",
    use: "Esposizione, shooting, styling"
  },
  "Leather Stud Pro": {
    text: "Scarpa da calcio in pelle con look classico e tacchetti FG, pensata per richiamare il calcio essenziale da campo asciutto.",
    era: "1998-2003",
    condition: "Molto buono",
    use: "Vetrina boot room"
  },
  "Training Zip 02": {
    text: "Tracksuit completa con zip frontale, collo alto e bande laterali: taglio da allenamento pre-partita e forte presenza vintage.",
    era: "2000-2004",
    condition: "Ottimo",
    use: "Lookbook, pop-up, set foto"
  },
  "Terrace Gum Sole": {
    text: "Sneaker bassa con suola gum e profilo da terrace culture, perfetta per completare outfit calcio-lifestyle.",
    era: "Contemporary archive",
    condition: "Nuovo esposizione",
    use: "Daily rotation e styling"
  },
  "Keeper Diamond": {
    text: "Maglia portiere con texture diamond e colore ad alto impatto, da usare come accento cromatico in esposizione.",
    era: "1992-1996",
    condition: "Ottimo",
    use: "Focus wall"
  },
  "Speed Red FG": {
    text: "Boot leggero con profilo speed e colorazione rossa, pensato per una vetrina più moderna e aggressiva.",
    era: "2004-2006",
    condition: "Molto buono",
    use: "Boot display"
  }
};

const filterButtons = document.querySelectorAll(".filter-button");
const productCards = document.querySelectorAll(".product-card");
const drawer = document.getElementById("detailDrawer");
const drawerTitle = document.getElementById("drawerTitle");
const drawerText = document.getElementById("drawerText");
const drawerEra = document.getElementById("drawerEra");
const drawerCondition = document.getElementById("drawerCondition");
const drawerUse = document.getElementById("drawerUse");
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    productCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

document.querySelectorAll(".detail-button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = products[button.dataset.item];

    drawerTitle.textContent = button.dataset.item;
    drawerText.textContent = item.text;
    drawerEra.textContent = item.era;
    drawerCondition.textContent = item.condition;
    drawerUse.textContent = item.use;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
  });
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", closeDrawer);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
  }
});

function closeDrawer() {
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const name = formData.get("name").trim();
  const interest = formData.get("interest");

  formStatus.textContent = `Richiesta registrata per ${name}: ${interest}.`;
  form.reset();
});
