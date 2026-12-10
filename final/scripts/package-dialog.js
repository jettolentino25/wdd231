export function setupPackageDialog() {
    const packageButton = document.querySelector("#open-package-details");
    const packageDialog = document.querySelector("#package-details");

    packageButton.addEventListener("click", () => {
        packageDialog.showModal();
    });
}