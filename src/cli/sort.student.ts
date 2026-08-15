import { Student } from "../model/student.model";
import { sortByMarks, sortByName } from "../services/service.student";
import { question } from "./input";


export async function sortStudents(): Promise<void> {

    console.log("\n====================================");
    console.log("          SORT STUDENTS");
    console.log("====================================");

    console.log("1. Sort by Marks");
    console.log("2. Sort by Name");

    const field = await question(
        "Enter your choice: "
    );


    console.log("\n1. Ascending");
    console.log("2. Descending");

    const orderChoice = await question(
        "Enter order: "
    );


    let order: "asc" | "desc";


    if (orderChoice === "1") {

        order = "asc";

    } else if (orderChoice === "2") {

        order = "desc";

    } else {

        console.log("Invalid order.");
        return;
    }


    let results: Student[];


    switch (field) {

        case "1":

            results = sortByMarks(order);

            break;


        case "2":

            results = sortByName(order);

            break;


        default:

            console.log("Invalid choice.");

            return;
    }


    if (results.length === 0) {

        console.log("No students found.");

        return;
    }


    console.log("\nSorted Students:");

    console.table(results);
}
