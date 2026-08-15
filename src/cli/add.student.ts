
import { Student } from "../model/student.model";

import { addStudent } from "../services/service.student";

import {
    validateId,
    validateName,
    validateEmail,
    validateAge,
    validateCourse,
    validateMarks
} from "../utils/validation";
import { question } from "./input";




export async function addNewStudent(): Promise<void> {

    const id = Number(
        await question("Enter student ID: ")
    );

    const name = await question(
        "Enter name: "
    );

    const email = await question(
        "Enter email: "
    );

    const age = Number(
        await question("Enter age: ")
    );

    const course = await question(
        "Enter course: "
    );

    const marks = Number(
        await question("Enter marks: ")
    );


    if (!validateId(id)) {
        console.log("Invalid ID.");
        return;
    }

    if (!validateName(name)) {
        console.log("Invalid name.");
        return;
    }

    if (!validateEmail(email)) {
        console.log("Invalid email.");
        return;
    }

    if (!validateAge(age)) {
        console.log("Invalid age.");
        return;
    }

    if (!validateCourse(course)) {
        console.log("Invalid course.");
        return;
    }

    if (!validateMarks(marks)) {
        console.log("Marks must be between 0 and 100.");
        return;
    }


    const student: Student = {
        id,
        name,
        email,
        age,
        course,
        marks
    };


    addStudent(student);

    console.log("\nStudent added successfully!");
}