import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { AppRoutesModule } from './app.routes';
import { HeaderComponent } from "./header/header.component";
import { AddStudentComponent } from './add-student/add-student.component';
import { StudentListComponent } from './student-list/student-list.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { HomePageComponent } from './home-page/home-page.component';
@Component({
  selector: 'app-root',
  
  imports: [RouterOutlet,
     FormsModule,
     AppRoutesModule,
     CommonModule,
     HeaderComponent
    ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'pcs-task-angular';
}
