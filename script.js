const codes = document.querySelectorAll(".code");

// Focus on first input
codes[0].focus();

codes.forEach((code, index) => {

    code.addEventListener("keydown", (e) => {

        // Allow only numbers
        if (e.key >= "0" && e.key <= "9") {
            e.preventDefault();

            code.value = e.key;

            // Move to next input
            if (index < codes.length - 1) {
                codes[index + 1].focus();
            }
        }

        // Backspace functionality
        else if (e.key === "Backspace") {
            e.preventDefault();

            if (code.value !== "") {
                code.value = "";
            } else if (index > 0) {
                codes[index - 1].value = "";
                codes[index - 1].focus();
            }
        }

        // Allow navigation keys
        else if (
            e.key === "Tab" ||
            e.key === "ArrowLeft" ||
            e.key === "ArrowRight"
        ) {
            return;
        }

        else {
            e.preventDefault();
        }
    });

    // Handle pasted or programmatically entered values
    code.addEventListener("input", () => {
        code.value = code.value.replace(/\D/g, "").slice(-1);

        if (code.value && index < codes.length - 1) {
            codes[index + 1].focus();
        }
    });

});