const toggleButton = document.querySelector("#toggle-details");
const projectDetails = document.querySelector("#project-details");

if (toggleButton && projectDetails) {
    toggleButton.addEventListener("click", function () {
        projectDetails.hidden = !projectDetails.hidden;

        toggleButton.textContent = projectDetails.hidden
            ? "Show Project Details"
            : "Hide Project Details";

        toggleButton.setAttribute(
            "aria-expanded",
            String(!projectDetails.hidden)
        );
    });
}
// Fetch live GitHub profile information
const githubInfo = document.querySelector("#github-info");

if (githubInfo) {
    fetch("https://api.github.com/users/scamp2-ops")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to load GitHub data");
            }
            return response.json();
        })
        .then(function(data) {
            githubInfo.textContent =
                "GitHub Username: " + data.login +
                " | Public Repositories: " + data.public_repos +
                " | Followers: " + data.followers;
        })
        .catch(function(error) {
            githubInfo.textContent =
                "GitHub information is currently unavailable. Please try again later.";
        });
}
