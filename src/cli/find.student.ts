import { getStudentById } from "../services/service.student";
import { validateId } from "../utils/validation";
import { question } from "./input";


export async function findStudent(): Promise<void> {

    const id = Number(
        await question("Enter student ID: ")
    );

    if (!validateId(id)) {
        console.log("Invalid ID.");
        return;
    }

    const student = getStudentById(id);

    if (!student) {
        console.log(`Student with ID ${id} not found.`);
        return;
    }

    console.table([student]);
}