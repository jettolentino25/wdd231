import { setupPackageDialog } from "./package-dialog.js";

const offerings = document.querySelector("#lesson-offerings");
const instrumentFilter = document.querySelector("#instrument-filter");
const lessonUrl = new URL("../data/lessons.json", import.meta.url);
const storageKey = "keystone-preferred-instrument";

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
    card.className = "teacher-card";
    card.dataset.instrument = lesson.instrument;

    const title = document.createElement("h3");
    title.textContent = `${lesson.teacher} — ${lesson.instrument}`;
    card.append(title);

    const profileButton = document.createElement("button");
    profileButton.type = "button";
    profileButton.className = "teacher-profile-button";
    profileButton.setAttribute("aria-haspopup", "dialog");
    profileButton.setAttribute("aria-label", `View full profile for ${lesson.teacher}`);

    if (lesson.image) {
        const photo = document.createElement("img");
        photo.src = lesson.image;
        photo.alt = "";
        photo.width = lesson.imageWidth;
        photo.height = lesson.imageHeight;
        photo.loading = "lazy";
        profileButton.append(photo);
    }

    const buttonText = document.createElement("span");
    buttonText.textContent = "View full profile";
    profileButton.append(buttonText);
    card.append(profileButton);

    if (lesson.country) {
        const country = document.createElement("p");
        country.textContent = `Based in ${lesson.country}`;
        card.append(country);
    }

    const time = document.createElement("p");
    const firstLesson = dateFormat.format(new Date(lesson.startsAt));
    time.textContent = `First lesson (your local time): ${firstLesson}`;

    const rate = document.createElement("p");
    const packagePrice = priceFormat.format(lesson.rate);
    rate.textContent = `${packagePrice} for 12 weekly, one-hour, one-on-one lessons`;

    card.append(time, rate);

    const profile = createTeacherProfile(lesson, title.textContent);
    card.append(profile);

    profileButton.addEventListener("click", () => {
        profile.showModal();
    });

    return card;
}

function createTeacherProfile(lesson, title) {
    const profile = document.createElement("dialog");
    profile.className = "teacher-profile-dialog";
    profile.setAttribute("aria-label", `Full profile for ${lesson.teacher}`);

    const profileTitle = document.createElement("h2");
    profileTitle.textContent = title;
    profile.append(profileTitle);

    const paragraphs = [
        lesson.country && `Based in ${lesson.country}`,
        lesson.bio,
        lesson.education && `Education: ${lesson.education}`,
        lesson.teaching && `Teaching focus: ${lesson.teaching}`
    ];

    for (const text of paragraphs) {
        if (text) {
            const paragraph = document.createElement("p");
            paragraph.textContent = text;
            profile.append(paragraph);
        }
    }

    for (const [label, entries] of [
        ["Awards", lesson.awards],
        ["Performances", lesson.performances]
    ]) {
        if (Array.isArray(entries) && entries.length > 0) {
            const heading = document.createElement("h3");
            heading.textContent = label;

            const list = document.createElement("ul");

            for (const entry of entries) {
                const item = document.createElement("li");
                item.textContent = entry;
                list.append(item);
            }

            profile.append(heading, list);
        }
    }

    const closeForm = document.createElement("form");
    closeForm.method = "dialog";

    const closeButton = document.createElement("button");
    closeButton.type = "submit";
    closeButton.textContent = "Close";
    closeButton.autofocus = true;
    closeForm.append(closeButton);

    profile.append(closeForm);
    return profile;
}

function filterLessons() {
    const selectedInstrument = instrumentFilter.value;

    offerings.querySelectorAll(".teacher-card").forEach((card) => {
        card.hidden = selectedInstrument !== "" &&
            card.dataset.instrument !== selectedInstrument;
    });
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

setupPackageDialog();

const savedInstrument = localStorage.getItem(storageKey);

if (Array.from(instrumentFilter.options).some((option) => option.value === savedInstrument)) {
    instrumentFilter.value = savedInstrument;
}

instrumentFilter.addEventListener("change", () => {
    filterLessons();
    localStorage.setItem(storageKey, instrumentFilter.value);
});

loadLessons();