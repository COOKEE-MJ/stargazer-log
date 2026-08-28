const repositoryList = document.querySelector('#repository-list');
const repositoryCount = document.querySelector('#repository-count');
const status = document.querySelector('#status');

const formatDate = (date) => new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
}).format(new Date(`${date}T00:00:00`));

const formatStars = (stars) => new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
}).format(stars);

const createRepositoryMarkup = ({ repository, description, language, stars, starredAt }) => {
  const repositoryUrl = `https://github.com/${repository}`;

  return `
    <li class="repository">
      <div>
        <h3 class="repository-name"><a href="${repositoryUrl}">${repository}</a></h3>
        <p class="repository-description">${description}</p>
        <div class="repository-meta">
          <span>${language}</span>
          <span class="repository-stars"><span class="star" aria-hidden="true">★</span> ${formatStars(stars)} stars</span>
        </div>
      </div>
      <time class="repository-date" datetime="${starredAt}">${formatDate(starredAt)}</time>
    </li>`;
};

const renderRepositories = (repositories) => {
  repositoryList.innerHTML = repositories.map(createRepositoryMarkup).join('');
  repositoryCount.textContent = `${repositories.length} repositories`;
  status.textContent = '';
};

fetch('events.json')
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load events.json (${response.status})`);
    }
    return response.json();
  })
  .then(renderRepositories)
  .catch((error) => {
    status.textContent = 'The repository list could not be loaded.';
    console.error(error);
  });