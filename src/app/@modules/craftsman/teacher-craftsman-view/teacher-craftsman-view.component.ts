import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-teacher-craftsman-view',
  standalone: true,
  imports: [RouterModule, MatButtonModule],
  templateUrl: './teacher-craftsman-view.component.html'
})
export class TeacherCraftsmanViewComponent { }
