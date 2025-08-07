import { Component, OnInit } from "@angular/core";
import { StudentService } from "../services/student-serveice";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-student-list",
    
    templateUrl: "./student-list.component.html",
    styleUrls: ["./student-list.component.css"],
    standalone: true,
    imports:[CommonModule]
})
export class StudentListComponent implements OnInit {
  students: any[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.students = this.studentService.getStudents();
  }

  deleteStudent(index: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(index);
    }
  }
}