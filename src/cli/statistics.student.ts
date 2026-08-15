import { getStudentStatistics } from "../services/service.student";


export function showStatistics(): void {

    const statistics = getStudentStatistics();


    if (statistics.totalStudents === 0) {

        console.log(
            "\nNo students available for statistics."
        );

        return;
    }


    console.log("\n====================================");
    console.log("        STUDENT STATISTICS");
    console.log("====================================");


    console.log(
        `Total Students   : ${statistics.totalStudents}`
    );

    console.log(
        `Average Marks    : ${statistics.averageMarks.toFixed(2)}`
    );

    console.log(
        `Highest Marks    : ${statistics.highestMarks}`
    );

    console.log(
        `Lowest Marks     : ${statistics.lowestMarks}`
    );

    console.log(
        `Passed Students  : ${statistics.passedStudents}`
    );

    console.log(
        `Failed Students  : ${statistics.failedStudents}`
    );

    console.log("====================================");
}