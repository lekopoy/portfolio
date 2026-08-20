const projectGrid = document.getElementById("projects");

async function loadProjects() {
  try {
    const response = await fetch('./json/projects.json');
    const projects = await response.json();

    Object.values(projects).forEach(project => {
      tagHTML = ``;
      project.tags.forEach(tag => {
        tagHTML += `
          <a class="tag" href="https://www.python.org" target="_blank">
            <img src="images/coding-lang-icons/python-original.svg" alt="">
            <h6>${tag}</h6>
          </a>`;
      });
      projectGrid.innerHTML += `
        <div class="project-card">
          <img class="project-image" src="images/project-icons/${project.image}" alt="">
          <div class="info">
            <h1>${project.name}</h1>
            <p>${project.description}</p>
            <div class="tags">
              ${tagHTML}
            </div>
          </div>
        </div>`;
    });
  } catch (error) {
    console.error('Error loading JSON:', error);
  }
}

loadProjects()