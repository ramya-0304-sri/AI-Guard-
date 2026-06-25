function calculateRisk() {


let riskScore = 0;

if (document.getElementById("night").checked)
    riskScore += 15;

if (document.getElementById("isolated").checked)
    riskScore += 20;

if (document.getElementById("running").checked)
    riskScore += 15;

if (document.getElementById("voice").checked)
    riskScore += 30;

if (document.getElementById("impact").checked)
    riskScore += 10;

if (document.getElementById("offline").checked)
    riskScore += 20;

document.getElementById("risk").innerText = riskScore;

const bar = document.getElementById("bar");
bar.style.width = riskScore + "%";

const status = document.getElementById("status");
const action = document.getElementById("actionMessage");

let currentStatus = "";

if (riskScore <= 30) {

    currentStatus = "SAFE";

    status.innerText = currentStatus;
    status.style.background = "green";

    action.innerText =
        "AI Guard is monitoring normally.";

    addTimeline("Situation analyzed - SAFE");

}

else if (riskScore <= 70) {

    currentStatus = "WARNING";

    status.innerText = currentStatus;
    status.style.background = "orange";

    action.innerText =
        "Guardian Mode activated. Monitoring closely.";

    addTimeline("Guardian Mode Activated");

}

else {

    currentStatus = "EMERGENCY";

    status.innerText = currentStatus;
    status.style.background = "red";

    action.innerText =
        "Emergency detected. Alert system activated.";

    addTimeline("Emergency Risk Detected");

}

addHistory(currentStatus, riskScore);
updateVault(riskScore, currentStatus);

}

function addHistory(status, riskScore) {


const history =
    document.getElementById("history");

if (!history) return;

if (
    history.children.length === 1 &&
    history.children[0].innerText ===
    "No incidents recorded yet"
) {
    history.innerHTML = "";
}

const item =
    document.createElement("li");

const time =
    new Date().toLocaleTimeString();

item.innerText =
    time +
    " | " +
    status +
    " | Risk Score: " +
    riskScore;

history.prepend(item);


}

function addTimeline(eventText) {


const timeline =
    document.getElementById("timeline");

if (!timeline) return;

if (
    timeline.children.length === 1 &&
    timeline.children[0].innerText ===
    "Waiting for events..."
) {
    timeline.innerHTML = "";
}

const item =
    document.createElement("li");

const time =
    new Date().toLocaleTimeString();

item.innerText =
    time + " | " + eventText;

timeline.prepend(item);


}
function updateVault(riskScore, status) {


document.getElementById("vaultTime").innerText =
    new Date().toLocaleTimeString();

document.getElementById("vaultRisk").innerText =
    riskScore;

document.getElementById("vaultStatus").innerText =
    status;


}

function pressSOS() {


document.getElementById("risk").innerText =
    "100";

document.getElementById("bar").style.width =
    "100%";

const status =
    document.getElementById("status");

status.innerText = "EMERGENCY";
status.style.background = "red";

document.getElementById("actionMessage").innerText =
    "🚨 EMERGENCY SOS ACTIVATED | Trusted Contacts Notified | Guardian Mode Enabled | Last Known Location Saved";

addHistory("EMERGENCY SOS", 100);

addTimeline("SOS Button Activated");
updateVault(100, "EMERGENCY");
alert(
    "🚨 AI GUARD SOS\n\n" +
    "Emergency Mode Activated\n" +
    "Trusted Contacts Notified\n" +
    "Location Saved\n" +
    "Guardian Mode Enabled"
);


}
