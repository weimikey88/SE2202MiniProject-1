/**
 * Define the Course and Assignment concepts using the constructor functions
 */


// create the objects using the constructor functions

// Assignment constructor function. Represents a single assignment with a title and due date.
function Assignment(title, dueDate) {
    this.title = title;
    this.dueDate = dueDate;
}

// Prints assignment's title and due date. Defined on the prototype so all Assignment objects share the same function.
Assignment.prototype.printAssignment = function() {
    console.log("   Title: " + this.title + " | Due Date: " + this.dueDate);
};

// Course constructor function. Represents a course with name, instructor, credit hours, and assignments
function Course(courseName, instructor, creditHours, assignments) {
    this.courseName = courseName;
    this.instructor = instructor;
    this.creditHours = creditHours;
    this.assignments = assignments;
}

// Prints the course name, instructor, credit hours and all associated assignments. Defined on the prototype so all Course objects share the same function.
Course.prototype.courseInfo = function() {
    console.log("Course: " + this.courseName + " | Instructor: " + this.instructor + " | Credit Hours: " + this.creditHours);
    console.log("Assignments >>>");
    
    // Iterate through each Assignment object in the course and print its details
    for (let a of this.assignments) {
        a.printAssignment();
    }
};

// Create Assignment objects
let a1 = new Assignment("Project Proposal", "Jan 15");
let a2 = new Assignment("Midterm Report", "Feb 20");
let a3 = new Assignment("Final Report", "Mar 30");
let a4 = new Assignment("Presentation", "Apr 10");

// Create Course objects containing assignments
let c1 = new Course("Software Engineering", "Dr. Pepper", 3, [a1, a2]);
let c2 = new Course("Data Science", "Dr. Evil", 6, [a3, a4]);

// Display course information for both c1 and c2
c1.courseInfo();
c2.courseInfo();

