// Check if the user is logged in
const isLoggedIn = localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {
    window.location.href = "index.html";
}


// Display username
const username = localStorage.getItem("username");

if (username) {
    document.getElementById("userName").textContent = username;
}


// Greeting
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

let timeGreeting = "Hello";

if (hour < 12) {
    timeGreeting = "Good Morning";
} else if (hour < 18) {
    timeGreeting = "Good Afternoon";
} else {
    timeGreeting = "Good Evening";
}

if (greeting) {
    greeting.textContent = `${timeGreeting}, ${username}!`;
}


// Logout
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function () {

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");

    window.location.href = "index.html";
});


// Recent Activity Table
const activities = [
    {
        date: "2026-08-19",
        activity: "Submitted Web Systems Assignment",
        status: "Completed"
    },
    {
        date: "2026-08-18",
        activity: "Viewed Grades",
        status: "Completed"
    },
    {
        date: "2026-08-17",
        activity: "Opened My Courses",
        status: "Active"
    },
    {
        date: "2026-08-16",
        activity: "Checked Assignment Deadline",
        status: "Pending"
    }
];

const activityTableBody =
    document.getElementById("activityTableBody");

activities.forEach(function (item) {

    const row =
        document.createElement("tr");

    row.innerHTML = `
        <td>${item.date}</td>
        <td>${item.activity}</td>
        <td>${item.status}</td>
    `;

    activityTableBody.appendChild(row);
});


// Lab 4 Features
document.addEventListener("DOMContentLoaded", async function () {

    const assignmentTableBody =
        document.getElementById("assignmentTableBody");

    const searchInput =
        document.getElementById("searchInput");

    const courseFilter =
        document.getElementById("courseFilter");

    const statusFilter =
        document.getElementById("statusFilter");

    const exportBtn =
        document.getElementById("exportBtn");

    const minGrade =
        document.getElementById("minGrade");

    const maxGrade =
        document.getElementById("maxGrade");

    const data =
        await initializeData();


    // Display Assignments
    function displayAssignments(assignments) {

        assignmentTableBody.innerHTML = "";

        assignments.forEach(assignment => {

            const row =
                document.createElement("tr");

            const titleCell =
                document.createElement("td");

            titleCell.textContent =
                assignment.title;

            const courseCell =
                document.createElement("td");

            courseCell.textContent =
                assignment.course;

            const statusCell =
                document.createElement("td");

            statusCell.textContent =
                assignment.status;

            row.appendChild(titleCell);
            row.appendChild(courseCell);
            row.appendChild(statusCell);

            assignmentTableBody.appendChild(row);

        });

    }


    // Initial Display
    displayAssignments(data.assignments);


    // Dynamic Assignment Alert
    const assignmentAlert =
        document.getElementById("assignmentAlert");


    function updateAssignmentAlert() {

        const pendingAssignments =
            data.assignments.filter(
                assignment =>
                    assignment.status === "Pending"
            );

        const pendingCount =
            pendingAssignments.length;


        if (pendingCount > 0) {

            assignmentAlert.classList.remove(
                "alert-success"
            );

            assignmentAlert.classList.add(
                "alert-warning"
            );

            assignmentAlert.innerHTML = `
                <strong>Pending Assignment Alert:</strong>
                You have ${pendingCount} pending assignment(s).
            `;

        } else {

            assignmentAlert.classList.remove(
                "alert-warning"
            );

            assignmentAlert.classList.add(
                "alert-success"
            );

            assignmentAlert.innerHTML = `
                <strong>All Clear:</strong>
                You have no pending assignments.
            `;

        }

    }


    updateAssignmentAlert();


    // Get Filtered Assignments
    function getFilteredAssignments() {

        const searchText =
            searchInput.value.toLowerCase();

        const selectedCourse =
            courseFilter.value;

        const selectedStatus =
            statusFilter.value;


        return data.assignments.filter(assignment => {

            const matchesSearch =
                assignment.title
                    .toLowerCase()
                    .includes(searchText) ||

                assignment.course
                    .toLowerCase()
                    .includes(searchText);


            const matchesCourse =
                selectedCourse === "all" ||
                assignment.course === selectedCourse;


            const matchesStatus =
                selectedStatus === "all" ||
                assignment.status === selectedStatus;


            return (
                matchesSearch &&
                matchesCourse &&
                matchesStatus
            );

        });

    }


    // Apply Search and Filters
    function applyFilters() {

        const filteredAssignments =
            getFilteredAssignments();

        displayAssignments(filteredAssignments);

    }


    searchInput.addEventListener(
        "input",
        applyFilters
    );


    courseFilter.addEventListener(
        "change",
        applyFilters
    );


    statusFilter.addEventListener(
        "change",
        applyFilters
    );


    // Grade Performance Chart
    const gradeChartCanvas =
        document.getElementById("gradeChart");

    const gradePerformanceChart =
        new Chart(gradeChartCanvas, {

            type: "bar",

            data: {
                labels:
                    data.grades.map(
                        item => item.course
                    ),

                datasets: [
                    {
                        label: "Grade",

                        data:
                            data.grades.map(
                                item => item.grade
                            )
                    }
                ]
            },

            options: {
                responsive: true,

                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }

        });


    // Grade Range Filter
    function filterGrades() {

        const minimum =
            minGrade.value === ""
                ? 0
                : Number(minGrade.value);

        const maximum =
            maxGrade.value === ""
                ? 100
                : Number(maxGrade.value);


        const filteredGrades =
            data.grades.filter(item => {

                return (
                    item.grade >= minimum &&
                    item.grade <= maximum
                );

            });


        gradePerformanceChart.data.labels =
            filteredGrades.map(
                item => item.course
            );


        gradePerformanceChart.data.datasets[0].data =
            filteredGrades.map(
                item => item.grade
            );


        gradePerformanceChart.update();

    }


    minGrade.addEventListener(
        "input",
        filterGrades
    );


    maxGrade.addEventListener(
        "input",
        filterGrades
    );


    // Assignment Status Chart
    const assignmentChartCanvas =
        document.getElementById(
            "assignmentChart"
        );


    const completedCount =
        data.assignments.filter(
            assignment =>
                assignment.status === "Completed"
        ).length;


    const pendingCount =
        data.assignments.filter(
            assignment =>
                assignment.status === "Pending"
        ).length;


    const assignmentStatusChart =
        new Chart(assignmentChartCanvas, {

            type: "doughnut",

            data: {

                labels: [
                    "Completed",
                    "Pending"
                ],

                datasets: [
                    {
                        data: [
                            completedCount,
                            pendingCount
                        ]
                    }
                ]

            },

            options: {
                responsive: true
            }

        });


    // Course Assignment Distribution Chart
    const courseAssignmentChartCanvas =
        document.getElementById(
            "courseAssignmentChart"
        );


    const courseNames = [
        "Web Systems and Technologies",
        "Information Management",
        "Data Communication and Networking",
        "Platform Technologies"
    ];


    const assignmentCounts =
        courseNames.map(course => {

            return data.assignments.filter(
                assignment =>
                    assignment.course === course
            ).length;

        });


    new Chart(
        courseAssignmentChartCanvas,
        {

            type: "bar",

            data: {

                labels: courseNames,

                datasets: [
                    {
                        label:
                            "Number of Assignments",

                        data:
                            assignmentCounts
                    }
                ]

            },

            options: {

                responsive: true,

                scales: {

                    y: {
                        beginAtZero: true,

                        ticks: {
                            stepSize: 1
                        }
                    }

                }

            }

        }
    );


    // Export Assignments to CSV
    function exportAssignmentsToCSV(
        assignments
    ) {

        let csvContent =
            "Assignment,Course,Status\n";


        assignments.forEach(
            assignment => {

                csvContent +=
                    `"${assignment.title}",` +
                    `"${assignment.course}",` +
                    `"${assignment.status}"\n`;

            }
        );


        const blob =
            new Blob(
                [csvContent],
                { type: "text/csv" }
            );


        const url =
            URL.createObjectURL(blob);


        const link =
            document.createElement("a");

        link.href = url;

        link.download =
            "student_assignments.csv";


        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(url);

    }


    // Export Button
    exportBtn.addEventListener(
        "click",
        function () {

            const filteredAssignments =
                getFilteredAssignments();

            exportAssignmentsToCSV(
                filteredAssignments
            );

        }
    );


    // Real-Time Update Simulation
    function simulateRealTimeUpdate() {

        const assignments =
            data.assignments;

        const randomIndex =
            Math.floor(
                Math.random() *
                assignments.length
            );

        const selectedAssignment =
            assignments[randomIndex];


        if (
            selectedAssignment.status ===
            "Pending"
        ) {

            selectedAssignment.status =
                "Completed";

        } else {

            selectedAssignment.status =
                "Pending";

        }


        // Update Table
        applyFilters();


        // Update Alert
        updateAssignmentAlert();


        // Update Assignment Status Chart
        const completedCount =
            data.assignments.filter(
                assignment =>
                    assignment.status ===
                    "Completed"
            ).length;


        const pendingCount =
            data.assignments.filter(
                assignment =>
                    assignment.status ===
                    "Pending"
            ).length;


        assignmentStatusChart
            .data
            .datasets[0]
            .data = [
                completedCount,
                pendingCount
            ];


        assignmentStatusChart.update();


        // Show Notification
        const updateNotification =
            document.getElementById(
                "updateNotification"
            );


        updateNotification.textContent =
            `${selectedAssignment.title} status changed to ${selectedAssignment.status}`;


        updateNotification.style.display =
            "block";


        setTimeout(
            function () {

                updateNotification
                    .style
                    .display = "none";

            },
            4000
        );

    }


    // Run Every 15 Seconds
    setInterval(
        simulateRealTimeUpdate,
        15000
    );

});