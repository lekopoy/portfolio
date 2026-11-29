const projectGrid = document.getElementById("projects");

async function loadProjects() {
  try {
    const projectsResponse = await fetch('./json/projects.json');
    const projects = await projectsResponse.json();

    const tagImagesResponse = await fetch('./json/tags.json');
    const tags = await tagImagesResponse.json();

    Object.values(projects).forEach(project => {
      tagHTML = ``;

      project.tags.forEach(tag => {
        const tagData = tags[tag];
        if (!tagData) return;
        
        tagHTML += `
          <a class="tag" href="${tagData.link}" target="_blank">
            <img src="${tagData.image}" alt="">
            <h6>${tag}</h6>
          </a>`;
      });
      projectGrid.innerHTML += `
        <div class="project-card">
          <img class="project-image" src="images/project-icons/${project.image}" alt="">
          <div class="info">
            <a href="${project.repo}" target="_blank"><h1>${project.name}</h1></a>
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