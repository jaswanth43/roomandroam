async function loadPGData() {
  try {
    const responsemen = await fetch('pgmenlist.json');
    const responsewomen = await fetch('pgwomenlist.json');
    const datamen = await responsemen.json();
    const datawomen= await responsewomen.json();
//fetching data for men and women list
    const containermen = document.getElementById('pgmenlist');
    const containerwomen = document.getElementById('pgwomenlist');
    function cardadd(pg)
    {
         const card = document.createElement('div');
      card.classList.add('card');

      card.innerHTML = `
        <img src="${pg.image}" alt="${pg.name}">
        <div class="rating">
          <p>${pg.rating}
            <i class="fa-solid fa-star"></i>
          </p>
        </div>
        <div class="card-content">
          <h3 class="pg-name">${pg.name}</h3>
          <p class="price">${pg.price}</p>
          <p class="pgaddress">
            <i class="fa-solid fa-location-arrow"></i> ${pg.distance}
          </p>
          <a href="${pg.detailsLink}" class="detail">view all details</a>
        </div>
      `;
      
      if(pg.gender==="men"){
         
      containermen.appendChild(card);
      }
      else if(pg.gender==="women"){
        containerwomen.appendChild(card);

      }

    }

    datamen.forEach(cardadd);
    datawomen.forEach(cardadd);

  } catch (error) {
    console.error("Failed to fetch PG data:", error);
  }
}

// Call the function to load data
loadPGData();
