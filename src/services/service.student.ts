import { students } from '../data/student.data';
import { Student } from './../model/student.model';

export function addStudent(student: Student): void  {
    students.push(student)
}

export function getAllStudents(): Student[] {
return students;
}

export function getStudentById(id: number) : Student | undefined {
    return students.find((student) => student.id ===id)
}

export function updateStudent(id: number, updateStudent: Student): boolean {
     const index = students.findIndex(
        (student) => student.id === id
     );

     if(index === -1) {
        return false;
     }

     students[index] = updateStudent;

     return true;
}

export function deleteStudentById(id: number): boolean {

    const index = students.findIndex(
        (student) => student.id === id
    );

    if (index === -1) {
        return false;
    }

    students.splice(index, 1);

    return true;
}

export function searchStudents(keyword: string): Student[] {

    const search = keyword.toLowerCase();

    return students.filter((student) =>
        student.name.toLowerCase().includes(search) ||
        student.email.toLowerCase().includes(search) ||
        student.course.toLowerCase().includes(search)
    );
}

export function filterByCourse(course: string): Student[] {

    const searchCourse = course.toLowerCase();

    return students.filter((student) =>
        student.course.toLowerCase() === searchCourse
    );
}


export function filterByResult(
    result: "Pass" | "Fail"
): Student[] {

    return students.filter((student) => {

        if (result === "Pass") {
            return student.marks >= 40;
        }

        return student.marks < 40;
    });
}

export function getStudentStatistics() {

    const totalStudents = students.length;

    if (totalStudents === 0) {
        return {
            totalStudents: 0,
            averageMarks: 0,
            highestMarks: 0,
            lowestMarks: 0,
            passedStudents: 0,
            failedStudents: 0
        };
    }


    const marks = students.map(
        (student) => student.marks
    );


    const totalMarks = marks.reduce(
        (sum, mark) => sum + mark,
        0
    );


    const averageMarks =
        totalMarks / totalStudents;


    const highestMarks =
        Math.max(...marks);


    const lowestMarks =
        Math.min(...marks);


    const passedStudents =
        students.filter(
            (student) => student.marks >= 40
        ).length;


    const failedStudents =
        students.filter(
            (student) => student.marks < 40
        ).length;


    return {
        totalStudents,
        averageMarks,
        highestMarks,
        lowestMarks,
        passedStudents,
        failedStudents
    };
}

export function sortByMarks(
    order: "asc" | "desc"
): Student[] {

    return [...students].sort((a, b) => {

        if (order === "asc") {
            return a.marks - b.marks;
        }

        return b.marks - a.marks;
    });
}

export function sortByName(
    order: "asc" | "desc"
): Student[] {

    return [...students].sort((a, b) => {

        const nameA = a.name.toLowerCase();
        const nameB = b.name.toLowerCase();

        if (order === "asc") {
            return nameA.localeCompare(nameB);
        }

        return nameB.localeCompare(nameA);
    });
}