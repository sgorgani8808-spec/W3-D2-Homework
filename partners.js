<script>
// partners.js
(function renderPartners(){
  const basePath = "images/"; // change to "images/partners/" if your files live there
  const data = [
    ["partner-bustour.png",     "Partner Bus Tours"],
    ["partner-cabinrental.png", "Partner Cabin Rental"],
    ["partner-campingadv.png",  "Partner Camping Adventure"],
    ["partner-collegetours.png","Partner College Tours"],
    ["partner-rentalbike.png",  "Partner Bike Rentals"],
    ["partner-tourgroup.png",   "Partner Tour Group"]
  ];

  const ul = document.getElementById("partners");
  if (!ul) return;

  ul.innerHTML = data.map(([file, alt]) => `
    <li class="partner">
      <img src="${basePath}${file}" alt="${alt}" loading="lazy" width="90" height="90">
    </li>
  `).join("");
})();
</script>
