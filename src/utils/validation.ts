export function validateId(id: number): boolean {
    return Number.isInteger(id) && id > 0;
}

export function validateName(name: string): boolean {
    return name.trim().length >= 2;
}

export function validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateAge(age: number): boolean {
    return Number.isInteger(age) && age > 0;
}

export function validateCourse(course: string): boolean {
    return course.trim().length >= 2;
}

export function validateMarks(marks: number): boolean {
    return Number.isInteger(marks) && marks >= 0 && marks <= 100;
}