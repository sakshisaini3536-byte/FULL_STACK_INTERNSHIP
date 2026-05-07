const students = {
    student1: {
        name: "Alice",
        marks: {
            math: 85,
            science: 90,
            english: 78
        }
    },
    student2: {
        name: "Bob",
        marks: {
            math: 75,
            science: 80,
            english: 88
        }
    },
    student3: {
        name: "Charlie",
        marks: {
            math: 95,
            science: 89,
            english: 92
        }
    },
    student4: {
        name: "David"
    }
};

const output = document.getElementById("output");

function printMessage(message, type = "result") {
    output.innerHTML += `<div class="${type}">${message}</div>`;
}

function delay() {
    const time = Math.floor(Math.random() * 1000) + 500;

    return new Promise((resolve) => {
        setTimeout(resolve, time);
    });
}

async function processStudent(student) {
    await delay();

    if (!student.marks) {
        throw new Error(`${student.name} has missing marks data`);
    }

    const marks = Object.values(student.marks);

    const total = marks.reduce((sum, mark) => {
        return sum + mark;
    }, 0);

    const average = total / marks.length;
    const status = average >= 80 ? "Pass" : "Fail";

    return {
        name: student.name,
        average: average.toFixed(2),
        status: status
    };
}

async function processAllStudents() {
    output.innerHTML = "";

    const results = [];
    const studentList = Object.values(students);

    for (const student of studentList) {
        printMessage(`Processing student: ${student.name}...`);

        try {
            const result = await processStudent(student);
            results.push(result);
        } catch (error) {
            printMessage(error.message, "result error");
        }
    }

    printMessage("<strong>Final Results</strong>");

    for (const result of results) {
        printMessage(
            `${result.name} has an average of ${result.average} - ${result.status}`
        );
    }
}
