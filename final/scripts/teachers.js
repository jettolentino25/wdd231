const offerings = document.querySelector("#lesson-offerings");
const lessonUrl = new URL("../data/lessons.json", import.meta.url);

const dateFormat = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
});

const priceFormat = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "PHP"
});

async function loadLessons() {
    try {
        const response = await fetch(lessonUrl);

        if (!response.ok) {
            throw new Error(`Lesson request failed with status ${response.status}.`);
        }

        const lessons = await response.json();

        lessons.forEach((lesson) => {
            const card = document.createElement("article");
            const title = document.createElement("h3");
            const teacher = document.createElement("p");
            const time = document.createElement("p");
            const rate = document.createElement("p");

            title.textContent = lesson.instrument;
            teacher.textContent = `Teacher: ${lesson.teacher}`;
            time.textContent = `Local time: ${dateFormat.format(new Date(lesson.startsAt))}`;
            rate.textContent = `Rate: ${priceFormat.format(lesson.rate)} per lesson`;

            card.append(title, teacher, time, rate);
            offerings.append(card);
        });
    } catch (error) {
        offerings.textContent = "Lessons could not be loaded. Please try again later.";
        console.error(error);
    }
}

loadLessons();