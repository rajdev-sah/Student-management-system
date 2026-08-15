import { searchStudents } from "../services/service.student";
import { question } from "./input";


export async function searchStudent(): Promise<void> {

    const keyword = await question(
        "Enter name, email, or course to search: "
    );

    if (keyword.trim() === "") {
        console.log("Search keyword cannot be empty.");
        return;
    }

    const results = searchStudents(keyword);

    if (results.length === 0) {
        console.log(
            `No students found for "${keyword}".`
        );
        return;
    }

    console.log(
        `\nStudents found for "${keyword}":`
    );

    console.table(results);
}
