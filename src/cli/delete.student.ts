import { deleteStudentById, getStudentById } from "../services/service.student";
import { validateId } from "../utils/validation";
import { question } from "./input";


export async function deleteStudent(): Promise<void> {

    const id = Number(
        await question("Enter student ID to delete: ")
    );


    if (!validateId(id)) {
        console.log("Invalid ID.");
        return;
    }


    const student = getStudentById(id);


    if (!student) {
        console.log("Student not found.");
        return;
    }


    const deleted = deleteStudentById(id);


    if (deleted) {
        console.log(
            `Student with ID ${id} deleted successfully!`
        );
    } else {
        console.log(
            `Failed to delete student with ID ${id}.`
        );
    }
}
