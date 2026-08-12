
import { students } from "../data/student.data"
import { Student } from "../model/model.student"



 export const addStudent(student: Student): void => {
    students.push(student)
 }

 export  const allStudent(): Student[] {
    return students;
 }