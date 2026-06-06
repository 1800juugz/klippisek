const correctPassword = "potatoli";

const input = document.getElementById("password");
const button = document.getElementById("unlockBtn");
const message = document.getElementById("message");
const reveal = document.getElementById("reveal");
const mainImage = document.getElementById("mainImage");
const subtitle = document.getElementById("subtitle");
const title1 = document.getElementById("title1");
const title2 = document.getElementById("title2");


const artistImagePath = "./assets/images/mac.gif";

function notifyUnlock() {
    fetch(`https://api.telegram.org/bot8820949085:AAFT-ZD_5cA9VpIV_mJV_tvFD_6-tbYl53E/sendMessage`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chat_id: "8890824929",
            text: `🎟️ Unlock!\nUA: ${navigator.userAgent}\nTime: ${new Date().toLocaleString()}`

        })
    }).catch(err => console.log("Telegram error:", err));
}

button.addEventListener("click", function () {
    const value = input.value;

    if (value === correctPassword) {

        message.textContent = "Checking…";
        message.style.color = "#111";

        setTimeout(() => {
            message.textContent = "Unlocked";

            // 🔔 send Telegram alert HERE (once unlock is confirmed)
            notifyUnlock();

            // STEP 1: fade image out
            mainImage.style.opacity = "0.2";
            document.body.style.background = "#dcb5d4";

            setTimeout(() => {

                // STEP 2: swap image while faded
                mainImage.src = artistImagePath;

                // STEP 3: fade back in
                mainImage.style.opacity = "1";

            }, 400);

            // STEP 4: remove inputs slightly later (staggered)
            setTimeout(() => {
                input.style.display = "none";
                button.style.display = "none";
                subtitle.style.display = "none";
                title1.style.display = "none";
                title2.style.display = "none";

                reveal.style.display = "block";
            }, 900);

        }, 800);

    } else {
        message.textContent = "Wrong code ❌";
        message.style.color = "red";

        input.animate([
            { transform: "translateX(0px)" },
            { transform: "translateX(-6px)" },
            { transform: "translateX(6px)" },
            { transform: "translateX(0px)" }
        ], {
            duration: 200
        });
    }
});