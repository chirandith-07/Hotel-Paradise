document.addEventListener("DOMContentLoaded", () => {

  let currentBooking = "None";
  let currentCost = 0;
  let overallBooking = [];
  let overallCost = 0;
  let loyaltyPoints = parseInt(localStorage.getItem("loyaltyPoints")) || 0;

  const roomPrices = { single: 25000, double: 35000, triple: 40000 };
  const adventurePrices = {
    localAdult: 5000,
    localKid: 2000,
    foreignAdult: 10000,
    foreignKid: 5000
  };
  const guidePrices = { adult: 1000, kid: 500 };

  function updateSummary() {
    const cb = document.getElementById("currentBooking");
    const cc = document.getElementById("currentCost");
    const ob = document.getElementById("overallBooking");
    const oc = document.getElementById("overallCost");
    const lp = document.getElementById("loyaltyPoints");

    if (cb) cb.textContent = currentBooking || "None";
    if (cc) cc.textContent = currentCost || 0;
    if (ob) ob.textContent = overallBooking.length ? overallBooking.join("; ") : "None";
    if (oc) oc.textContent = overallCost || 0;
    if (lp) lp.textContent = loyaltyPoints || 0;
  }

  function handleHotelBooking() {
    const roomType = document.getElementById("roomType")?.value;
    const numRooms = parseInt(document.getElementById("numRooms")?.value || "0", 10);
    const adults = parseInt(document.getElementById("adults")?.value || "0", 10);
    const children = parseInt(document.getElementById("children")?.value || "0", 10);
    const duration = parseInt(document.getElementById("duration")?.value || "0", 10);

    if (!roomType || numRooms <= 0 || duration <= 0) {
      alert("⚠ Please fill all required fields.");
      return;
    }

    let cost = (roomPrices[roomType] || 0) * numRooms * duration;

    if (document.querySelector("input[name='wifi']")?.checked) cost += 1000;
    if (document.querySelector("input[name='pool']")?.checked) cost += 2000;
    if (document.querySelector("input[name='garden']")?.checked) cost += 1500;
    if (document.querySelector("input[name='bed']")?.checked) cost += 3000;

    if (numRooms > 3) {
      loyaltyPoints += numRooms * 20;
      localStorage.setItem("loyaltyPoints", loyaltyPoints.toString());
    }

    currentBooking = `Hotel Booking: ${roomType} x${numRooms}, ${adults} Adults, ${children} Children, ${duration} nights`;
    currentCost = cost;

    overallBooking.push(currentBooking);
    overallCost += cost;

    updateSummary();
    alert("✅ Hotel booked successfully!");
  }

  function handleAdventureBooking() {
    const adventure = document.getElementById("adventure")?.value;
    const guideNeeded = document.querySelector("input[name='guide']:checked")?.value || "no";

    let cost = adventurePrices[adventure] || 0;
    if (guideNeeded === "yes") {
      cost += adventure.includes("Adult") ? guidePrices.adult : guidePrices.kid;
    }

    currentBooking = `Adventure Booking: ${adventure}, Guide: ${guideNeeded}`;
    currentCost = cost;

    overallBooking.push(currentBooking);
    overallCost += cost;

    updateSummary();
    alert("✅ Adventure booked successfully!");
  }

  function addToFavourites() {
    if (!currentBooking || currentBooking === "None" || currentCost <= 0) {
      alert("⚠ No current booking to save.");
      return;
    }
    const fav = { booking: currentBooking, cost: currentCost };
    localStorage.setItem("favouriteBooking", JSON.stringify(fav));
    alert("⭐ Booking saved as Favourite!");
  }

  function loadFavourite() {
    const favRaw = localStorage.getItem("favouriteBooking");
    if (!favRaw) {
      alert("⚠ No favourite saved yet.");
      return;
    }
    const fav = JSON.parse(favRaw);
    currentBooking = fav.booking || "None";
    currentCost = parseInt(fav.cost || 0, 10) || 0;

    overallBooking.push(currentBooking);
    overallCost += currentCost;

    updateSummary();
    alert("✅ Favourite booking loaded!");
  }

  function checkLoyalty() {
    loyaltyPoints = parseInt(localStorage.getItem("loyaltyPoints")) || 0;
    updateSummary();
    alert(`🏆 You have ${loyaltyPoints} loyalty points.`);
  }

  if (document.getElementById("bookNow")) {
    document.getElementById("bookNow").addEventListener("click", handleHotelBooking);
  }
  if (document.getElementById("bookAdventure")) {
    document.getElementById("bookAdventure").addEventListener("click", handleAdventureBooking);
  }
  if (document.getElementById("addToFavourites")) {
    document.getElementById("addToFavourites").addEventListener("click", addToFavourites);
  }
  if (document.getElementById("loadFavourite")) {
    document.getElementById("loadFavourite").addEventListener("click", loadFavourite);
  }
  if (document.getElementById("checkLoyalty")) {
    document.getElementById("checkLoyalty").addEventListener("click", checkLoyalty);
  }

  updateSummary();
});
