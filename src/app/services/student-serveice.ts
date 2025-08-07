import { Injectable } from "@angular/core";

@Injectable({
providedIn: "root",
}
)
export class StudentService {
    private students: any[] = [];

    constructor() {
        console.log("StudentService initialized");
    }

    addStudent(student: any): void {
        this.students.push(student);
        console.log("Student added:", student);
    }

    getStudents(): any[] {
        return this.students;
    }

    deleteStudent(index: number): void {
        if (index >= 0 && index < this.students.length) {
            const deletedStudent = this.students.splice(index, 1);
            console.log("Deleted student:", deletedStudent);
        } else {
            console.error("Invalid index for deletion");
        }
    }
}