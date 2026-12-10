const params = new URLSearchParams(window.location.search);

const student = params.get("student")?.trim();
const instrument = params.get("instrument")?.trim();
const goal = params.get("goal")?.trim();

if (student && instrument && goal) {
    document.querySelector("#summary-student").textContent = student;
    document.querySelector("#summary-instrument").textContent = instrument;
    document.querySelector("#summary-goal").textContent = goal;

    document.querySelector("#missing-request").hidden = true;
    document.querySelector("#request-details").hidden = false;
}