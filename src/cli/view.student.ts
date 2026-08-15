import { getAllStudents } from "../services/service.student";


export function viewAllStudents(): void {

    const students = getAllStudents();

    if (students.length === 0) {
        console.log("\nNo students found.");
        return;
    }

    console.log("\nAll Students:");

    console.table(students);
}