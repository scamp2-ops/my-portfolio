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
