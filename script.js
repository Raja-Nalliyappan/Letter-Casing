function updateClock() {

    const now = new Date();

    indiaTime.innerText =
        now.toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });

    indiaDate.innerText =
        now.toLocaleDateString("en-IN", {
            timeZone: "Asia/Kolkata",
            weekday: "long",
            month: "long",
            day: "numeric"
        });

    usTime.innerText =
        now.toLocaleTimeString("en-US", {
            timeZone: "America/New_York",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
        });

    usDate.innerText =
        now.toLocaleDateString("en-US", {
            timeZone: "America/New_York",
            weekday: "long",
            month: "long",
            day: "numeric"
        });
}

setInterval(updateClock, 1000);
updateClock();

const caseList = [
    ["Capitalize", "capitalizeText"],
    ["UPPERCASE", "upperText"],
    ["lowercase", "lowerText"],
    ["Title Case", "titleText"],
    ["Sentence case", "sentenceText"],
    ["Reverse Case", "reverseText"],
];

const casesContainer = document.getElementById("cases");

caseList.forEach(item => {

    casesContainer.innerHTML += `
            <div class="case-item">

                <div class="case-name">${item[0]}</div>

                <div class="result-box">

                    <div class="output" id="${item[1]}"></div>

                    <button onclick="copyText('${item[1]}',this)">
                        Copy
                    </button>

                </div>

            </div>`;
});

function capitalizeWords(text) {

    return text.toLowerCase()
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

function sentenceCase(text) {

    text = text.toLowerCase();

    return text.charAt(0).toUpperCase() + text.slice(1);
}

function reverseCase(text) {

    return text.split("").reverse().join("");
}

function updateCases() {

    let text = inputText.value;

    capitalizeText.innerText = capitalizeWords(text);
    upperText.innerText = text.toUpperCase();
    lowerText.innerText = text.toLowerCase();
    titleText.innerText = capitalizeWords(text);
    sentenceText.innerText = sentenceCase(text);
    reverseText.innerText = reverseCase(text);
}

function copyText(id, button) {

    navigator.clipboard.writeText(
        document.getElementById(id).innerText
    );

    button.innerText = "Copied";
    button.classList.add("copied");

    setTimeout(() => {

        button.innerText = "Copy";
        button.classList.remove("copied");

    }, 2000);
}

async function translateText() {

    let text = inputText.value;
    let lang = languageSelect.value;

    if (!text) {

        translatedText.innerText = "";
        return;
    }

    try {

        let response = await fetch(
            `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${lang}&dt=t&q=${encodeURIComponent(text)}`
        );

        let data = await response.json();

        translatedText.innerText =
            data[0].map(item => item[0]).join("");

    } catch {

        translatedText.innerText = "Translation failed";
    }
}

async function loadQuotes() {

    try {

        let [kuralRes, quoteRes] = await Promise.all([
            fetch("thirukkural.json"),
            fetch("quotes.json")
        ]);

        if (!kuralRes.ok || !quoteRes.ok) {
            throw new Error("JSON file missing");
        }

        let kuralData = await kuralRes.json();
        let quoteData = await quoteRes.json();

        let kurals = kuralData.kural;
        let quotes = quoteData.quotes;

        let randomKural =
            kurals[Math.floor(Math.random() * kurals.length)];

        let randomQuote =
            quotes[Math.floor(Math.random() * quotes.length)];

        document.getElementById("quoteText").innerHTML = `

<div class="quotes-flex">

    <div class="kural-card">

        <div class="kural-line1">
            ${randomKural.Line1}
             <span class="kural-author">— திருவள்ளுவர்</span>
        </div>

        <div class="kural-line2">
            ${randomKural.Line2}
        </div>

        <div class="kural-mv">
            ${randomKural.mv}
        </div>

    </div>

    <div class="english-card">

        <div class="english-quote">
            "${randomQuote.quote}"
        </div>

        <div class="english-author">
            — ${randomQuote.author}
        </div>

    </div>

</div>
`;

    } catch (e) {

        document.getElementById("quoteText").innerHTML = `
            <div class="quote-box">
                Quotes not loading
            </div>
        `;
    }
}

loadQuotes();