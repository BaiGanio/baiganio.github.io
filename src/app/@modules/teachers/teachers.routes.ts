import { Routes } from '@angular/router';
import { TeachersComponent } from './teachers.component';
import { TeacherDetailsComponent } from './teacher-details/teacher-details.component';

export const TEACHERS_ROUTES: Routes = [
  { path: '', component: TeachersComponent },
  { path: ':id', component: TeacherDetailsComponent },
];
