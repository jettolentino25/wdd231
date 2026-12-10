const offerings = document.querySelector("#lesson-offerings");
const lessonUrl = new URL("../data/lessons.json", import.meta.url);

const dateFormat = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short"
});

const priceFormat = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    currencyDisplay: "code"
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

            const firstLesson = dateFormat.format(new Date(lesson.startsAt));
            const packagePrice = priceFormat.format(lesson.rate);

            title.textContent = lesson.instrument;
            teacher.textContent = `Teacher: ${lesson.teacher}`;
            time.textContent = `First lesson (your local time): ${firstLesson}`;
            rate.textContent = `${packagePrice} for 12 one-on-one lessons (1 hour each, once a week)`;

            card.append(title, teacher, time, rate);
            offerings.append(card);
        });
    } catch (error) {
        offerings.textContent = "Lessons could not be loaded. Please try again later.";
        console.error(error);
    }
}

loadLessons();