let users = [];

function addSkill() {
    let name = document.getElementById("name").value;
    let skill = document.getElementById("skill").value;
    let percent = document.getElementById("percent").value;

    let user = {
        name: name,
        skill: skill.toLowerCase(),
        percent: percent
    };

    users.push(user);

    alert("Skill Added!");
}

function searchSkill() {
    let search = document.getElementById("searchSkill").value.toLowerCase();
    let resultDiv = document.getElementById("result");

    resultDiv.innerHTML = "";

    let found = users.filter(u => u.skill === search);

    if (found.length === 0) {
        resultDiv.innerHTML = "<p>No user found</p>";
        return;
    }

    found.forEach(u => {
        resultDiv.innerHTML += `
            <div class="skill-box">
                <h3>${u.name}</h3>
                <p>${u.skill}</p>
                <div class="skill-bar">
                    <div class="skill-fill" style="width:${u.percent}%">
                        ${u.percent}%
                    </div>
                </div>
            </div>
        `;
    });
}