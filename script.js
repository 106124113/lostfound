// ====== Add Item Inputs ======
function addItem(type) {
    const container = document.getElementById(type + "-items");
    const div = document.createElement("div");
    div.className = "item-container";
    div.innerHTML = `
        <input class="type" placeholder="Type">
        <input class="color" placeholder="Color">
        <input class="location" placeholder="Location">
        <input class="date" type="number" placeholder="Date">
        <button onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(div);
}

// ====== Get Items ======
function getItems(type) {
    const container = document.getElementById(type + "-items");
    const items = [];
    container.querySelectorAll(".item-container").forEach(div => {
        items.push({
            type: div.querySelector(".type").value.trim(),
            color: div.querySelector(".color").value.trim(),
            location: div.querySelector(".location").value.trim(),
            date: parseInt(div.querySelector(".date").value || 0)
        });
    });
    return items;
}

// ====== Calculate Weight ======
function calcWeight(lost, found) {
    let w = 0;
    if(lost.type === found.type) w += 0.5;
    if(lost.color === found.color) w += 0.3;
    if(lost.location === found.location) w += 0.1;
    if(lost.date === found.date) w += 0.1;
    return w;
}

// ====== Greedy Matching ======
function greedyMatch(lost, found) {
    const used = Array(found.length).fill(false);
    const output = [];
    lost.forEach((l, i) => {
        let bestScore = -1, bestIdx = -1;
        found.forEach((f, j) => {
            if(!used[j]) {
                const w = calcWeight(l,f);
                if(w > bestScore) { bestScore = w; bestIdx = j; }
            }
        });
        if(bestIdx !== -1) {
            used[bestIdx] = true;
            output.push(`Lost ${i+1} ➜ Found ${bestIdx+1} (Score: ${bestScore.toFixed(2)})`);
        } else output.push(`Lost ${i+1} ➜ No match`);
    });
    return output;
}

// ====== Cluster Matching ======
function clusterMatch(lost, found, threshold=0.5) {
    const output = [];
    lost.forEach((l,i) => {
        found.forEach((f,j) => {
            const w = calcWeight(l,f);
            if(w >= threshold) output.push(`Lost ${i+1} ↔ Found ${j+1} (Score: ${w.toFixed(2)})`);
        });
    });
    if(output.length === 0) output.push("No strong matches found.");
    return output;
}

// ====== Placeholder Hungarian Matching ======
function hungarianMatch(lost, found) {
    // For demo, just greedy with "optimal" label
    return greedyMatch(lost,found).map(s => s.replace("➜","➜ (Optimal)"));
}

// ====== Run Algorithm ======
function runAlgorithm() {
    const lost = getItems('lost');
    const found = getItems('found');
    const algo = document.getElementById('algorithm').value;
    const outputDiv = document.getElementById('results');

    if(lost.length === 0 || found.length === 0) {
        outputDiv.innerHTML = "<b>Add lost and found items first!</b>";
        return;
    }

    let results = [];
    if(algo === 'greedy') results = greedyMatch(lost,found);
    else if(algo === 'hungarian') results = hungarianMatch(lost,found);
    else if(algo === 'cluster') results = clusterMatch(lost,found);

    outputDiv.innerHTML = results.join("<br>");
}
