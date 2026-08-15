import { Student } from "../model/student.model";

import {
    getStudentById,
    updateStudent
} from "../services/service.student";

import {
    validateId,
    validateName,
    validateEmail,
    validateAge,
    validateCourse,
    validateMarks
} from "../utils/validation";
import { question } from "./input";




export async function editStudent(): Promise<void> {

    const id = Number(
        await question(
            "Enter student ID to update: "
        )
    );


    if (!validateId(id)) {

        console.log("Invalid ID.");

        return;
    }


    const existingStudent =
        getStudentById(id);


    if (!existingStudent) {

        console.log(
            `Student with ID ${id} not found.`
        );

        return;
    }


    console.log(
        "\nCurrent Student Information:"
    );

    console.table([existingStudent]);


    const name = await question(
        `Enter new name (${existingStudent.name}): `
    );


    const email = await question(
        `Enter new email (${existingStudent.email}): `
    );


    const age = Number(
        await question(
            `Enter new age (${existingStudent.age}): `
        )
    );


    const course = await question(
        `Enter new course (${existingStudent.course}): `
    );


    const marks = Number(
        await question(
            `Enter new marks (${existingStudent.marks}): `
        )
    );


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

        console.log(
            "Marks must be between 0 and 100."
        );

        return;
    }


    const updatedStudent: Student = {

        id: existingStudent.id,

        name,
        email,
        age,
        course,
        marks
    };


    const updated = updateStudent(
        id,
        updatedStudent
    );


    if (updated) {

        console.log(
            "\nStudent updated successfully!"
        );

    } else {

        console.log(
            "\nFailed to update student."
        );
    }
}