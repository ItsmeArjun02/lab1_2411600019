const studentData = {
    assignments: [
{
    id: 1,
    title: "Web Systems Laboratory Activity 3",
    course: "Web Systems and Technologies",
    status: "Pending"
},
{
    id: 2,
    title: "Information Management Activity",
    course: "Information Management",
    status: "Completed"
},
{
    id: 3,
    title: "Networking Assignment",
    course: "Data Communication and Networking",
    status: "Pending"
},
{
    id: 4,
    title: "Platform Technologies Activity",
    course: "Platform Technologies",
    status: "Completed"
},
{
    id: 5,
    title: "Web Systems Quiz 1",
    course: "Web Systems and Technologies",
    status: "Completed"
},
{
    id: 6,
    title: "Web Systems Activity 2",
    course: "Web Systems and Technologies",
    status: "Pending"
},
{
    id: 7,
    title: "Information Management Quiz 1",
    course: "Information Management",
    status: "Pending"
},
{
    id: 8,
    title: "Database Activity",
    course: "Information Management",
    status: "Completed"
},
{
    id: 9,
    title: "Networking Quiz 1",
    course: "Data Communication and Networking",
    status: "Completed"
},
{
    id: 10,
    title: "Networking Activity 2",
    course: "Data Communication and Networking",
    status: "Pending"
},
{
    id: 11,
    title: "Platform Quiz 1",
    course: "Platform Technologies",
    status: "Completed"
},
{
    id: 12,
    title: "Platform Activity 2",
    course: "Platform Technologies",
    status: "Pending"
}
    ],

    grades: [
        {
            course: "Web Systems and Technologies",
            grade: 95
        },
        {
            course: "Information Management",
            grade: 92
        },
        {
            course: "Data Communication and Networking",
            grade: 90
        },
        {
            course: "Platform Technologies",
            grade: 91
        }
    ]
};


function initializeData() {
    return new Promise((resolve) => {

        setTimeout(() => {
            resolve(studentData);
        }, 500);

    });
}


function getAssignments() {
    return studentData.assignments;
}


function getGrades() {
    return studentData.grades;
}


function filterByCourse(course) {

    if (course === "all") {
        return studentData.assignments;
    }

    return studentData.assignments.filter(
        assignment => assignment.course === course
    );
}


function filterByStatus(status) {

    if (status === "all") {
        return studentData.assignments;
    }

    return studentData.assignments.filter(
        assignment => assignment.status === status
    );
}


function searchAssignments(query) {

    const searchText = query.toLowerCase();

    return studentData.assignments.filter(assignment => {

        return (
            assignment.title.toLowerCase().includes(searchText) ||
            assignment.course.toLowerCase().includes(searchText)
        );

    });
}


function getPendingAssignments() {

    return studentData.assignments.filter(
        assignment => assignment.status === "Pending"
    );

}