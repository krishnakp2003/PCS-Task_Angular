import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddStudentComponent } from './add-student/add-student.component';
import { StudentListComponent } from './student-list/student-list.component';
import { HeaderComponent } from './header/header.component';
import { HomePageComponent } from './home-page/home-page.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'homePage',
        pathMatch: 'prefix'
    },

    {
        path: 'homePage',
        component: HomePageComponent
    },

    {
       path: 'add-student',
      component: AddStudentComponent
       
    },
    {
        path: 'student-list',
        component: StudentListComponent
    }
];
@NgModule({
    imports: [
        RouterModule.forChild(routes)
    ],
    exports: [
        RouterModule
    ]
})
export class AppRoutesModule {

}
