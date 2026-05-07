const uniqueUsers = new Set();
const userDataMap = new Map();

let generator = idGenerator();

const messageBox = document.getElementById("messageBox");
const userOutput = document.getElementById("userOutput");

function* idGenerator() {
    let count = 1;

    while (true) {
        const id = "U" + String(count).padStart(3, "0");
        yield id;
        count = count + 1;
    }
}

function showMessage(message, type = "") {
    messageBox.innerHTML += `<div class="message ${type}">${message}</div>`;
}

function clearMessages() {
    messageBox.innerHTML = "";
}

function addUser(email) {
    const cleanEmail = email.trim().toLowerCase();

    if (cleanEmail === "") {
        showMessage("Please enter a valid email.", "error");
        return;
    }

    if (uniqueUsers.has(cleanEmail)) {
        showMessage(`${cleanEmail} already exists. Duplicate user not added.`, "error");
        return;
    }

    const newId = generator.next().value;

    uniqueUsers.add(cleanEmail);
    userDataMap.set(cleanEmail, {
        id: newId,
        email: cleanEmail,
        score: 0,
        level: "Beginner",
        entries: []
    });

    showMessage(`${cleanEmail} added successfully with ID ${newId}.`, "success");
    displayUsers();
}

function updateUserData(email, data) {
    const cleanEmail = email.trim().toLowerCase();

    if (!uniqueUsers.has(cleanEmail)) {
        showMessage(`${cleanEmail} does not exist. Add user first.`, "error");
        return;
    }

    const oldData = userDataMap.get(cleanEmail);
    const updatedData = {
        ...oldData,
        score: data.score,
        level: data.level,
        entries: [...oldData.entries, data]
    };

    userDataMap.set(cleanEmail, updatedData);
    showMessage(`${cleanEmail} data updated successfully.`, "success");
    displayUsers();
}

function searchUserById(id) {
    const cleanId = id.trim().toUpperCase();

    for (const userData of userDataMap.values()) {
        if (userData.id === cleanId) {
            showMessage(
                `Found: ${userData.email}, Score: ${userData.score}, Level: ${userData.level}`,
                "success"
            );
            return;
        }
    }

    showMessage(`No user found with ID ${cleanId}.`, "error");
}

function removeUser(email) {
    const cleanEmail = email.trim().toLowerCase();

    if (!uniqueUsers.has(cleanEmail)) {
        showMessage(`${cleanEmail} does not exist.`, "error");
        return;
    }

    uniqueUsers.delete(cleanEmail);
    userDataMap.delete(cleanEmail);

    showMessage(`${cleanEmail} removed from Set and Map.`, "success");
    displayUsers();
}

function resetSystem() {
    uniqueUsers.clear();
    userDataMap.clear();
    generator = idGenerator();
    clearMessages();
    showMessage("System reset. Generator restarted from U001.", "success");
    displayUsers();
}

function displayUsers() {
    if (userDataMap.size === 0) {
        userOutput.innerHTML = `<div class="user-card">No users available.</div>`;
        return;
    }

    let output = "";

    for (const [email, data] of userDataMap) {
        output += `
            <div class="user-card">
                <p><strong>ID:</strong> ${data.id}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Score:</strong> ${data.score}</p>
                <p><strong>Level:</strong> ${data.level}</p>
                <p><strong>Total Entries:</strong> ${data.entries.length}</p>
            </div>
        `;
    }

    userOutput.innerHTML = output;
}

function addUserFromInput() {
    clearMessages();
    const emailInput = document.getElementById("emailInput");
    addUser(emailInput.value);
    emailInput.value = "";
    emailInput.focus();
}

function updateUserDataFromInput() {
    clearMessages();

    const email = document.getElementById("updateEmailInput").value;
    const score = Number(document.getElementById("scoreInput").value);
    const level = document.getElementById("levelInput").value.trim();

    if (level === "" || Number.isNaN(score)) {
        showMessage("Please enter valid score and level.", "error");
        return;
    }

    updateUserData(email, {
        score: score,
        level: level
    });
}

function searchUserFromInput() {
    clearMessages();
    const id = document.getElementById("searchIdInput").value;
    searchUserById(id);
}

function removeUserFromInput() {
    clearMessages();
    const email = document.getElementById("removeEmailInput").value;
    removeUser(email);
}

function loadSampleData() {
    resetSystem();
    clearMessages();

    addUser("alice@example.com");
    addUser("bob@example.com");
    addUser("alice@example.com");

    updateUserData("alice@example.com", {
        score: 92,
        level: "Advanced"
    });

    updateUserData("bob@example.com", {
        score: 75,
        level: "Intermediate"
    });
}

displayUsers();
