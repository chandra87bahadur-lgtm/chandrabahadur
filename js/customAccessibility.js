document.addEventListener("DOMContentLoaded", function () {

    const body = document.body;

    function toggleFeature(id, className) {
        const btn = document.getElementById(id);
        btn.addEventListener("click", () => {
            body.classList.toggle(className);

            // Toggle aria-pressed
            let pressed = btn.getAttribute("aria-pressed") === "true";
            btn.setAttribute("aria-pressed", !pressed);
        });
    }

    // Features
    toggleFeature("btn-s9", "bigger-text");
    toggleFeature("btn-s17", "big-text");
    toggleFeature("btn-s13", "text-spacing");
    toggleFeature("btn-s12", "line-height");
    toggleFeature("btn-df", "dyslexia-font");
    toggleFeature("btn-invert", "invert");
    toggleFeature("btn-s10", "highlight-links");
    toggleFeature("btn-s11", "hide-images");
    toggleFeature("btn-animation", "pause-animations");
    toggleFeature("btn-cursor", "big-cursor");

    // Dark Mode (checkbox)
    document.getElementById("checkbox").addEventListener("change", function () {
        body.classList.toggle("dark-mode");
    });

    // 🔊 Text-to-Speech (WORKING)
    document.getElementById("speak").onclick = () => {
        const text = document.body.innerText;
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = "en-IN";
        window.speechSynthesis.speak(speech);
    };

    // 🔁 Reset All
    document.getElementById("reset-all").onclick = () => {
        body.className = "";
        window.speechSynthesis.cancel();

        document.querySelectorAll("[aria-pressed]").forEach(btn => {
            btn.setAttribute("aria-pressed", "false");
        });

        document.getElementById("checkbox").checked = false;
    };

    // 🎯 Widget Toggle (FIXED)
    const widget = document.getElementById("uw-main");
    const trigger = document.getElementById("uw-widget-custom-trigger");
    const closeBtn = document.querySelector(".uwaw-close");

    trigger.addEventListener("click", () => {
        const isOpen = widget.style.display === "block";
        widget.style.display = isOpen ? "none" : "block";
        trigger.setAttribute("aria-expanded", !isOpen);
    });

    closeBtn.addEventListener("click", () => {
        widget.style.display = "none";
        trigger.setAttribute("aria-expanded", "false");
    });

});

const btnSaturate = document.getElementById("btn-saturate");

btnSaturate.addEventListener("click", () => {
    if (document.body.classList.contains("saturate-high")) {
        document.body.classList.remove("saturate-high");
        document.body.classList.add("saturate-max");
    } else if (document.body.classList.contains("saturate-max")) {
        document.body.classList.remove("saturate-max");
    } else {
        document.body.classList.add("saturate-high");
    }
});
const btnAdhd = document.getElementById("btn-adhd");

// Load saved preference
if (localStorage.getItem("adhdMode") === "on") {
    document.body.classList.add("adhd-mode");
}

// Toggle on click
btnAdhd.addEventListener("click", () => {
    document.body.classList.toggle("adhd-mode");

    // Save state
    if (document.body.classList.contains("adhd-mode")) {
        localStorage.setItem("adhdMode", "on");
    } else {
        localStorage.setItem("adhdMode", "off");
    }
});
/* Bigger texts */
const btnText = document.getElementById("btn-s9");

// Load saved state
let textLevel = localStorage.getItem("textSize") || "normal";
applyTextSize(textLevel);

// Click handler
btnText.addEventListener("click", () => {
    if (textLevel === "normal") {
        textLevel = "large";
    } else if (textLevel === "large") {
        textLevel = "xlarge";
    } else {
        textLevel = "normal";
    }

    applyTextSize(textLevel);
    localStorage.setItem("textSize", textLevel);


});
