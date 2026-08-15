import { filterByCourse, filterByResult } from "../services/service.student";
import { question } from "./input";


export async function filterStudents(): Promise<void> {

    console.log("\nFilter Students");
    console.log("1. Filter by Course");
    console.log("2. Filter by Result");

    const choice = await question(
        "Enter your choice: "
    );


    switch (choice) {

        case "1": {

            const course = await question(
                "Enter course: "
            );

            if (course.trim() === "") {
                console.log("Course cannot be empty.");
                return;
            }

            const results = filterByCourse(course);

            if (results.length === 0) {
                console.log(
                    `No students found in course "${course}".`
                );
                return;
            }

            console.log(
                `\nStudents in ${course}:`
            );

            console.table(results);

            break;
        }


        case "2": {

            const result = await question(
                "Enter result (Pass/Fail): "
            );


            const normalizedResult =
                result.trim().toLowerCase();


            if (
                normalizedResult !== "pass" &&
                normalizedResult !== "fail"
            ) {
                console.log(
                    "Result must be Pass or Fail."
                );
                return;
            }


            const finalResult =
                normalizedResult === "pass"
                    ? "Pass"
                    : "Fail";


            const results =
                filterByResult(finalResult);


            if (results.length === 0) {
                console.log(
                    `No students found with result ${finalResult}.`
                );
                return;
            }


            console.log(
                `\n${finalResult} Students:`
            );

            console.table(results);

            break;
        }


        default:

            console.log("Invalid choice.");
    }
}
