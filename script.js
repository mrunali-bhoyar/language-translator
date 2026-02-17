const API_KEY = "YOUR_HF_TOKEN";

async function translateText() {
    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;
    const output = document.getElementById("outputText");
    const loading = document.getElementById("loading");

    if (!text) {
        alert("Please enter text");
        return;
    }

    loading.style.display = "block";
    output.innerText = "";

    try {
        const response = await fetch(
            "https://api-inference.huggingface.co/models/facebook/m2m100_418M",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    inputs: text,
                    parameters: {
                        src_lang: source === "auto" ? "en" : source,
                        tgt_lang: target
                    }
                })
            }
        );

        const data = await response.json();

        if (data.error) {
            output.innerText = "Model loading... wait 20 seconds.";
        } else {
            const translated = data[0].translation_text;
            output.innerText = translated;
            saveHistory(text, translated);
        }

    } catch (error) {
        output.innerText = "Translation failed.";
    }

    loading.style.display = "none";
}

function copyText() {
    const text = document.getElementById("outputText").innerText;
    navigator.clipboard.writeText(text);
    alert("Copied!");
}

function saveHistory(input, output) {
    const historyList = document.getElementById("historyList");
    const li = document.createElement("li");
    li.innerText = `${input} ➝ ${output}`;
    historyList.prepend(li);
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// 🎤 Voice Input
function startVoice() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = function(event) {
        document.getElementById("inputText").value =
            event.results[0][0].transcript;
    };
}
