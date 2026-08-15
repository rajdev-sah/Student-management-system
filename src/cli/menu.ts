import { rl, question } from "./input";

import { addNewStudent } from "./add.student";
import { viewAllStudents } from "./view.student";
import { findStudent } from "./find.student";
import { editStudent } from "./update.student";
import { deleteStudent } from "./delete.student";
import { searchStudent } from "./search.student";
import { filterStudents } from "./filter.student";
import { showStatistics } from "./statistics.student";
import { sortStudents } from "./sort.student";


export async function startMenu(): Promise<void> {

    let running = true;

    while (running) {

        console.log("\n==========================================");
        console.log("       STUDENT MANAGEMENT SYSTEM");
        console.log("==========================================");

        console.log("1.  Add Student");
        console.log("2.  View All Students");
        console.log("3.  Find Student");
        console.log("4.  Update Student");
        console.log("5.  Delete Student");
        console.log("6.  Search Students");
        console.log("7.  Filter Students");
        console.log("8.  Student Statistics");
        console.log("9.  Sort Students");
        console.log("10. Exit");

        console.log("==========================================");


        const choice = await question(
            "\nEnter Your Choice: "
        );


        switch (choice) {

            // 1. Add Student
            case "1":
                await addNewStudent();
                break;


            // 2. View All Students
            case "2":
                viewAllStudents();
                break;


            // 3. Find Student
            case "3":
                await findStudent();
                break;


            // 4. Update Student
            case "4":
                await editStudent();
                break;


            // 5. Delete Student
            case "5":
                await deleteStudent();
                break;


            // 6. Search Students
            case "6":
                await searchStudent();
                break;


            // 7. Filter Students
            case "7":
                await filterStudents();
                break;


            // 8. Student Statistics
            case "8":
                showStatistics();
                break;


            // 9. Sort Students
            case "9":
                await sortStudents();
                break;


            // 10. Exit
            case "10":
                console.log(
                    "\nThank you for using Student Management System."
                );

                running = false;
                break;


            // Invalid choice
            default:
                console.log(
                    "\nInvalid choice. Please enter 1-10."
                );
        }
    }


    rl.close();
}