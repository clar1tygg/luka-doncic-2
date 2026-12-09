fetch("data/student.json")
  .then(response => response.json())
  .then(({ program, student, people }) => {
    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-url").href = program.programUrl;

    const photo = document.querySelector("#student-photo");
    photo.src = student.photo;
    photo.alt = student.alt;
    document.querySelector("#student-name").textContent = student.name;
    document.querySelector("#student-role").textContent = student.role;
    const email = document.querySelector("#student-email");
    email.textContent = student.email;
    email.href = "mailto:" + student.email;
    document.querySelector("#student-kr1").href = student.kr1Url;
    document.querySelector("#student-kr2").href = student.kr2Url;

    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <div class="col">
          <div class="card h-100">
            <img src="${person.photo}" class="card-img-top" alt="${person.alt}">
            <div class="card-body">
              <p class="card-subtitle text-secondary mb-1">${person.role}</p>
              <h3 class="card-title h6">${person.name}</h3>
              <a href="mailto:${person.email}">${person.email}</a><br>
              <a href="${person.siteUrl}" target="_blank" rel="noopener">Страница сотрудника</a>
            </div>
          </div>
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные о студенте:", error));
