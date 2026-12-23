
// 1. DARK / LIGHT MODE

const darkModeButton = document.createElement("button");
darkModeButton.textContent = "Dark Mode";
darkModeButton.type = "button";
darkModeButton.id = "darkModeButton";
document.body.appendChild(darkModeButton);

darkModeButton.style.cssText =
    "position:fixed; top:15px; right:15px; padding:10px 15px; z-index:1000; cursor:pointer;";

const darkStyles = document.createElement("style");
darkStyles.textContent = `
    body.dark-mode {
        background-color: #222;
        color: white;
    }

    body.dark-mode section,
    body.dark-mode article {
        color: white;
    }

    body.dark-mode article {
        background-color: #444;
    }

    body.dark-mode h2 {
        color: #ffd166;
    }
`;
document.head.appendChild(darkStyles);

darkModeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeButton.textContent = "Light Mode";
    } else {
        darkModeButton.textContent = "Dark Mode";
    }
});


// 2. CONTACT FORM EMAIL VALIDATION

const contactForm = document.querySelector("form");

if (contactForm) {
    const emailInput = contactForm.querySelector(
        'input[type="email"], input[name="email"]'
    );

    if (emailInput) {
        const errorMessage = document.createElement("p");
        errorMessage.style.color = "red";
        emailInput.insertAdjacentElement("afterend", errorMessage);

        contactForm.addEventListener("submit", function (event) {
            const email = emailInput.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (email === "" || !emailPattern.test(email)) {
                event.preventDefault();
                errorMessage.textContent = "Please enter a valid email address.";
            } else {
                errorMessage.textContent = "";
            }
        });

        emailInput.addEventListener("input", function () {
            errorMessage.textContent = "";
        });
    }
}


// 3. BACK TO TOP BUTTON

const topButton = document.createElement("button");
topButton.textContent = "↑ Back to Top";
topButton.type = "button";
topButton.id = "topButton";

topButton.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 10px 15px;
    background-color: #243b6b;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    display: none;
`;

document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
