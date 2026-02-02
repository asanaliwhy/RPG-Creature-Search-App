const input = document.getElementById("search-input");
const button = document.getElementById("search-button");
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const weight = document.getElementById("weight");
const height = document.getElementById("height");
const types = document.getElementById("types");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const spAttack = document.getElementById("special-attack");
const spDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");
const specialName = document.getElementById("special_name");
const specialDesc = document.getElementById("special_desc");


async function creatureSearch(query) {
    const url = `https://rpg-creature-api.freecodecamp.rocks/api/creature/${query}`;


    try {
        const res = await fetch(url);
        if (!res.ok) {
            alert("Creature not found");
            return;
        }
        const data = await res.json();
        updateUI(data);
    }
    catch (err) {
        console.error(err)
    }
}

const updateUI = (data) => {
    creatureName.textContent = data.name.toUpperCase();
    creatureId.textContent = `#${data.id}`;
    weight.textContent = `Weight: ${data.weight}`;
    height.textContent = `Height: ${data.height}`;
    types.innerHTML = "";
    data.types.forEach((item) => {
        let span = document.createElement("span");
        span.textContent = item.name.toUpperCase();
        span.classList.add("electric");
        span.classList.add(item.name.toLowerCase());
        types.appendChild(span);
    })
    specialName.textContent = data.special.name;
    specialDesc.textContent = data.special.description;
    hp.textContent = data.stats[0].base_stat;
    attack.textContent = data.stats[1].base_stat;
    defense.textContent = data.stats[2].base_stat;
    spAttack.textContent = data.stats[3].base_stat
    spDefense.textContent = data.stats[4].base_stat
    speed.textContent = data.stats[5].base_stat
}

button.addEventListener("click", () => {
    const value = input.value.toLowerCase().trim();
    if (!value) {
        alert("Please enter creature name or id");
        return;
    }
    creatureSearch(value);
})
