import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { TeacherCraftsmanViewComponent } from './teacher-craftsman-view/teacher-craftsman-view.component';
import { StudentCraftsmanViewComponent } from './student-craftsman-view/student-craftsman-view.component';
import { BloggerCraftsmanViewComponent } from './blogger-craftsman-view/blogger-craftsman-view.component';

@Component({
  selector: 'app-craftsman-menu',
  standalone: true,
  imports: [MatTabsModule, TeacherCraftsmanViewComponent, StudentCraftsmanViewComponent, BloggerCraftsmanViewComponent],
  template: `
    <h1 class="title">Craftsman Menu</h1>
    <hr>
    <mat-tab-group>
      <mat-tab label="Teacher"><br><app-teacher-craftsman-view></app-teacher-craftsman-view></mat-tab>
      <mat-tab label="Student"><br><app-student-craftsman-view></app-student-craftsman-view></mat-tab>
      <mat-tab label="Blogger"><br><app-blogger-craftsman-view></app-blogger-craftsman-view></mat-tab>
    </mat-tab-group>
  `
})
export class CraftsmanMenuComponent { }
