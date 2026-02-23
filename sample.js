window.onload = function () {

    if (!localStorage.getItem("appPassword")) {
        showCreatePassword();
    } else if (!localStorage.getItem("isLoggedIn")) {
        showLogin();
    } else {
        showApp();
    }

    loadChecklist();
};

// PASSWORD CREATE
function createPassword() {
    const pass = document.getElementById("newPass").value;
    if (pass === "") return alert("Password required");

    localStorage.setItem("appPassword", pass);
    showLogin();
}

// LOGIN
function login() {
    const pass = document.getElementById("loginPass").value;
    const savedPass = localStorage.getItem("appPassword");

    if (pass === savedPass) {
        localStorage.setItem("isLoggedIn", "true");
        showApp();
    } else {
        alert("Wrong Password");
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("isLoggedIn");
    showLogin();
}

// PAGE SWITCH
function showCreatePassword() {
    document.getElementById("createPassPage").classList.remove("hidden");
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("appPage").classList.add("hidden");
}

function showLogin() {
    document.getElementById("createPassPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("appPage").classList.add("hidden");
}

function showApp() {
    document.getElementById("createPassPage").classList.add("hidden");
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("appPage").classList.remove("hidden");
}

// TAB SWITCH
function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

// SAVE CONTENT
function saveContent(inputId, key) {
    const data = document.getElementById(inputId).value;
    localStorage.setItem(key, data);
    alert("Saved");
}

// CHECKLIST
function addChecklist() {
    const item = document.getElementById("listInput").value;
    if (item === "") return;

    let items = JSON.parse(localStorage.getItem("checklist")) || [];
    items.push(item);
    localStorage.setItem("checklist", JSON.stringify(items));
    document.getElementById("listInput").value = "";
    loadChecklist();
}

function loadChecklist() {
    let items = JSON.parse(localStorage.getItem("checklist")) || [];
    const container = document.getElementById("checklistContainer");
    if (!container) return;

    container.innerHTML = "";

    items.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${item}
            <button onclick="deleteChecklist(${index})">X</button>
        `;
        container.appendChild(li);
    });
}

function deleteChecklist(index) {
    let items = JSON.parse(localStorage.getItem("checklist"));
    items.splice(index, 1);
    localStorage.setItem("checklist", JSON.stringify(items));
    loadChecklist();
}