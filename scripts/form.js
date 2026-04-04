"use strict";

// Product array
const products = [
  { id: "fc-1888", name: "Flux Capacitor", averagerating: 4.5 },
  { id: "fc-2050", name: "Power Laces", averagerating: 4.7 },
  { id: "fs-1987", name: "Time Circuits", averagerating: 3.5 },
  { id: "ac-2000", name: "Low Voltage Reactor", averagerating: 3.9 },
  { id: "jj-1969", name: "Warp Equalizer", averagerating: 5.0 }
];

const productSelect = document.querySelector("#productName");

// select options 
products.forEach(product => {
  const option = document.createElement("option");
  option.value = product.id; // assignment says JS should use id as value
  option.textContent = product.name; // display uses name
  productSelect.appendChild(option);
});

// Footer
const year = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");

year.textContent = new Date().getFullYear();
lastModified.textContent = `Last Modification: ${document.lastModified}`;