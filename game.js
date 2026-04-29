let scene = 1;
const story = document.getElementById("story");
const choice1 = document.getElementById("choice1");
const choice2 = document.getElementById("choice2");

// Alla kaikki "scenet"
function showScene() {
    if (scene === 1) {
        story.textContent = "You wake up in an alley behind a dumpster. You have no recollection of last night. You look to your left and right. Both directions lead to darkness";
        choice1.textContent = "Head left";
        choice2.textContent = "Head right";
    } else if (scene === 2) {
        story.textContent = "You see a faint light ahead";
        choice1.textContent = "Head towards it";
        choice2.textContent = "Search your surroundings";
    } else if (scene === 3) {
        story.textContent = "You find a half-full bottle of liquor.";
        choice1.textContent = "Drink it";
        choice2.textContent = "Keep walking";
    } else if (scene === 4) {
        story.textContent = "You find a bus stop that takes you home safely";
        choice1.textContent = "Play again";
        choice2.style.display = "none";
    }

    // Alla nappien painon functiot
}
choice1.onclick = function () {
    if (scene === 1) scene = 2;
    else if (scene === 2) scene = 4;
    else if (scene === 3) scene = 1;
    else if (scene === 4) {
        scene = 1;
        choice2.style.display = "inline-block";
    }
    showScene();
};
choice2.onclick = function () {
    if (scene === 1) scene = 3;
    else if (scene === 2) scene = 3;
    else if (scene === 3) scene = 4;
    showScene();
};
showScene();