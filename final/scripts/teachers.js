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

function createLessonCard(lesson) {
    const card = document.createElement("article");
    card.dataset.instrument = lesson.instrument;

    const title = document.createElement("h3");
    title.textContent = `${lesson.teacher} — ${lesson.instrument}`;
    card.append(title);

    if (lesson.image) {
        const photo = document.createElement("img");
        photo.src = lesson.image;
        photo.alt = "";
        photo.width = lesson.imageWidth;
        photo.height = lesson.imageHeight;
        photo.loading = "lazy";
        card.append(photo);
    }

    if (lesson.country) {
        const country = document.createElement("p");
        country.textContent = `Based in ${lesson.country}`;
        card.append(country);
    }

    if (lesson.bio) {
        const bio = document.createElement("p");
        bio.textContent = lesson.bio;
        card.append(bio);
    }

    const time = document.createElement("p");
    const firstLesson = dateFormat.format(new Date(lesson.startsAt));
    time.textContent = `First lesson (your local time): ${firstLesson}`;

    const rate = document.createElement("p");
    const packagePrice = priceFormat.format(lesson.rate);
    rate.textContent = `${packagePrice} for 12 weekly, one-hour, one-on-one lessons`;

    card.append(time, rate);
    return card;
}

async function loadLessons() {
    try {
        const response = await fetch(lessonUrl);

        if (!response.ok) {
            throw new Error(`Lesson request failed with status ${response.status}.`);
        }

        const lessons = await response.json();
        const cards = lessons.flatMap((lesson) =>
            lesson.startTimes.map((startsAt) =>
                createLessonCard({ ...lesson, startsAt })
            )
        );

        if (cards.length === 0) {
            offerings.textContent = "No lesson openings are available right now.";
            return;
        }

        offerings.replaceChildren(...cards);
        filterLessons();
    } catch (error) {
        offerings.textContent = "Lessons could not be loaded. Please try again later.";
        console.error(error);
    }
}

const packageButton = document.querySelector("#open-package-details");
const packageDialog = document.querySelector("#package-details");

packageButton.addEventListener("click", () => {
    packageDialog.showModal();
});

const instrumentFilter = document.querySelector("#instrument-filter");
const storageKey = "keystone-preferred-instrument";

const savedInstrument = localStorage.getItem(storageKey);
if (Array.from(instrumentFilter.options).some((option) => option.value === savedInstrument)) {
    instrumentFilter.value = savedInstrument;
}

function filterLessons() {
    const selectedInstrument = instrumentFilter.value;

    offerings.querySelectorAll("article").forEach((card) => {
        card.hidden = selectedInstrument !== "" && card.dataset.instrument !== selectedInstrument;
    });
}

instrumentFilter.addEventListener("change", () => {
    filterLessons();
    localStorage.setItem(storageKey, instrumentFilter.value);
});

loadLessons();