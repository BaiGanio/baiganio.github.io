import { Component } from '@angular/core';
import { StudentInfoComponent } from '../../students/student-info/student-info.component';

@Component({
  selector: 'app-student-craftsman-view',
  standalone: true,
  imports: [StudentInfoComponent],
  templateUrl: './student-craftsman-view.component.html'
})
export class StudentCraftsmanViewComponent { }
