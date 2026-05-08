// Fetch GitHub User Data
const githubUsername = 'ujjwal36512';

async function fetchGitHubData() {
    try {
        // Fetch user data
        const userResponse = await fetch(`https://api.github.com/users/${githubUsername}`);
        const userData = await userResponse.json();

        // Update stats
        document.getElementById('repo-count').textContent = userData.public_repos;
        document.getElementById('follower-count').textContent = userData.followers;
        document.getElementById('following-count').textContent = userData.following;

        // Fetch repositories
        const reposResponse = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=stars&per_page=6`);
        const repos = await reposResponse.json();

        displayProjects(repos);
    } catch (error) {
        console.error('Error fetching GitHub data:', error);
    }
}

function displayProjects(repos) {
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';

    repos.forEach(repo => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `
            <div class="project-image">
                <i class="fas fa-code"></i>
            </div>
            <div class="project-content">
                <h3>${repo.name}</h3>
                <p>${repo.description || 'A great project by Ujjwal'}</p>
                <div class="project-tags">
                    ${repo.language ? `<span class="project-tag">${repo.language}</span>` : ''}
                    ${repo.forks_count > 0 ? `<span class="project-tag">⭐ ${repo.stargazers_count}</span>` : ''}
                </div>
                <div class="project-links">
                    <a href="${repo.html_url}" target="_blank">View Code</a>
                    ${repo.homepage ? `<a href="${repo.homepage}" target="_blank">Live Demo</a>` : ''}
                </div>
            </div>
        `;
        projectsGrid.appendChild(projectCard);
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.98)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    fetchGitHubData();
});