
const talkBtn = document.getElementById("talkBtn");
const statusText = document.getElementById("status");
const responseText = document.getElementById("response");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition;

function speak(message) {
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-IN";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

    responseText.innerText = message;
}

function processCommand(command) {
    command = command.toLowerCase().trim();

    statusText.innerText = "NOVA is responding...";

    if (command.includes("hello") || command.includes("hey")) {
        speak("Hello! How can I help you?");
    }

    else if (command.includes("how are you")) {
        speak("I am doing great. Thank you for asking!");
    }

    else if (command.includes("your name")) {
        speak("My name is Nova. I am your virtual assistant.");
    }

    else if (command.includes("open youtube")) {
        speak("Opening YouTube.");
        window.open("https://www.youtube.com", "_blank");
    }

    else if (command.includes("open google")) {
        speak("Opening Google.");
        window.open("https://www.google.com", "_blank");
    }

    else if (command.includes("open instagram")) {
        speak("Opening Instagram.");
        window.open("https://www.instagram.com", "_blank");
    }

    else if (command.includes("open facebook")) {
        speak("Opening Facebook.");
        window.open("https://www.facebook.com", "_blank");
    }

    else if (command.includes("time")) {
        const time = new Date().toLocaleTimeString("en-IN");
        speak("The current time is " + time);
    }

    else if (command.includes("date")) {
        const date = new Date().toLocaleDateString("en-IN");
        speak("Today's date is " + date);
    }

    else if (command.includes("calculator")) {
        speak("Opening calculator.");
        window.open("https://www.google.com/search?q=calculator", "_blank");
    }

    else if (command.includes("search")) {
        const searchQuery = command.replace("search", "").trim();

        if (searchQuery) {
            speak("Searching for " + searchQuery);
            window.open(
                "https://www.google.com/search?q=" +
                encodeURIComponent(searchQuery),
                "_blank"
            );
        } else {
            speak("Please tell me what you want to search.");
        }
    }

    else if (command.includes("thank you")) {
        speak("You're welcome. I am always here to help.");
    }

    else if (command.includes("bye")) {
        speak("Goodbye! Have a nice day.");
    }

    else {
        speak("Sorry, I did not understand that command.");
    }

    statusText.innerText = "Hello, I am NOVA";
}

if (SpeechRecognition) {
    recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = function () {
        statusText.innerText = "Listening...";
        talkBtn.innerText = "🎙 Listening...";
        talkBtn.disabled = true;
    };

    recognition.onresult = function (event) {
        const command = event.results[0][0].transcript;
        responseText.innerText = "You said: " + command;

        processCommand(command);
    };

    recognition.onerror = function (event) {
        statusText.innerText = "Something went wrong";

        if (event.error === "not-allowed") {
            responseText.innerText =
                "Please allow microphone access in your browser.";
        } else {
            responseText.innerText =
                "Please try speaking again.";
        }
    };

    recognition.onend = function () {
        talkBtn.innerText = "🎙 Click to Talk";
        talkBtn.disabled = false;

        if (statusText.innerText === "Listening...") {
            statusText.innerText = "Hello, I am NOVA";
        }
    };

    talkBtn.addEventListener("click", function () {
        window.speechSynthesis.cancel();
        recognition.start();
    });

} else {
    talkBtn.disabled = true;
    statusText.innerText = "Browser not supported";
    responseText.innerText =
        "Please use Google Chrome for speech recognition.";
}
