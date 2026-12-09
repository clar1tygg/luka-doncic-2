fetch("data/gallery.json")
  .then(response => response.json())
  .then(items => {
    document.querySelector("#gallery-list").innerHTML = items
      .map(item => `
        <div class="col">
          <div class="card h-100">
            <img src="${item.img}" class="card-img-top" alt="${item.title}">
            <div class="card-body">
              <h3 class="card-title h6">${item.title}</h3>
              <p class="card-text small text-secondary">${item.description}</p>
            </div>
          </div>
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить галерею:", error));
