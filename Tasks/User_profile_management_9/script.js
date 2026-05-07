let backendUser = {
    id: 1,
    name: "Manish",
    age: 25,
    role: "Developer"
};

let nextUserId = 2;

const profileOutput = document.getElementById("profileOutput");
const messageBox = document.getElementById("messageBox");

function mockApi(method, data = null) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (method === "GET") {
                if (!backendUser) {
                    reject("No profile found.");
                    return;
                }

                resolve({ message: "Profile fetched successfully.", user: backendUser });
            }

            if (method === "POST") {
                backendUser = {
                    id: nextUserId,
                    ...data
                };
                nextUserId = nextUserId + 1;

                resolve({ message: "Profile created successfully.", user: backendUser });
            }

            if (method === "PUT") {
                if (!backendUser) {
                    reject("Cannot update. Profile does not exist.");
                    return;
                }

                backendUser = {
                    id: backendUser.id,
                    ...data
                };

                resolve({ message: "Full profile updated successfully.", user: backendUser });
            }

            if (method === "PATCH") {
                if (!backendUser) {
                    reject("Cannot patch. Profile does not exist.");
                    return;
                }

                backendUser = {
                    ...backendUser,
                    ...data
                };

                resolve({ message: "One field updated successfully.", user: backendUser });
            }

            if (method === "DELETE") {
                if (!backendUser) {
                    reject("Profile is already deleted.");
                    return;
                }

                backendUser = null;
                resolve({ message: "Profile deleted successfully.", user: null });
            }
        }, 300);
    });
}

function showMessage(method, message, type = "") {
    messageBox.innerHTML = `
        <div class="message ${type}">
            <span class="method">${method}</span> - ${message}
        </div>
    ` + messageBox.innerHTML;
}

function renderProfile(user) {
    if (!user) {
        profileOutput.innerHTML = `<div class="profile-line">No user profile available.</div>`;
        return;
    }

    profileOutput.innerHTML = `
        <div class="profile-line"><strong>ID:</strong> ${user.id}</div>
        <div class="profile-line"><strong>Name:</strong> ${user.name}</div>
        <div class="profile-line"><strong>Age:</strong> ${user.age}</div>
        <div class="profile-line"><strong>Role:</strong> ${user.role}</div>
    `;
}

function getCreateFormData() {
    return {
        name: document.getElementById("createName").value.trim(),
        age: Number(document.getElementById("createAge").value),
        role: document.getElementById("createRole").value.trim()
    };
}

function getPutFormData() {
    return {
        name: document.getElementById("putName").value.trim(),
        age: Number(document.getElementById("putAge").value),
        role: document.getElementById("putRole").value.trim()
    };
}

function isValidUserData(userData) {
    return userData.name !== "" && userData.role !== "" && !Number.isNaN(userData.age);
}

async function viewProfile() {
    try {
        const response = await mockApi("GET");
        renderProfile(response.user);
        showMessage("GET", response.message);
    } catch (error) {
        renderProfile(null);
        showMessage("GET", error, "error");
    }
}

async function createProfile() {
    const userData = getCreateFormData();

    if (!isValidUserData(userData)) {
        showMessage("POST", "Please fill name, age, and role correctly.", "error");
        return;
    }

    const response = await mockApi("POST", userData);
    renderProfile(response.user);
    showMessage("POST", response.message);
}

async function updateFullProfile() {
    const userData = getPutFormData();

    if (!isValidUserData(userData)) {
        showMessage("PUT", "PUT needs full profile data: name, age, and role.", "error");
        return;
    }

    try {
        const response = await mockApi("PUT", userData);
        renderProfile(response.user);
        showMessage("PUT", response.message);
    } catch (error) {
        showMessage("PUT", error, "error");
    }
}

async function updateOneField() {
    const field = document.getElementById("patchField").value;
    let value = document.getElementById("patchValue").value.trim();

    if (value === "") {
        showMessage("PATCH", "Please enter a value to update.", "error");
        return;
    }

    if (field === "age") {
        value = Number(value);
    }

    try {
        const response = await mockApi("PATCH", {
            [field]: value
        });

        renderProfile(response.user);
        showMessage("PATCH", response.message);
    } catch (error) {
        showMessage("PATCH", error, "error");
    }
}

async function deleteProfile() {
    try {
        const response = await mockApi("DELETE");
        renderProfile(response.user);
        showMessage("DELETE", response.message);
    } catch (error) {
        renderProfile(null);
        showMessage("DELETE", error, "error");
    }
}

renderProfile(backendUser);
