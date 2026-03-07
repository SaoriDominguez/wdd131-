// Set current year and last modified date in the footer
const currentYear = new Date().getFullYear();
document.querySelector('#currentyear').textContent = currentYear;

// Set the "lastModified"
const lastModification = document.lastModified;
document.getElementById('lastModified').innerHTML = `Last Modification: ${lastModification}`;