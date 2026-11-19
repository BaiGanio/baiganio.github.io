import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { TeacherService } from '../../../@services/teacher.service';
import { ErrorHandlerService } from '../../../@services/error-handler.service';
import { TeacherPreviewModel } from '../../../@shared/models/teacher-preview.model';

@Component({
  selector: 'app-teacher-details',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './teacher-details.component.html'
})
export class TeacherDetailsComponent implements OnInit {
  loading = false;
  teacher?: TeacherPreviewModel;

  constructor(
    private activatedRoute: ActivatedRoute,
    private errorHandlerService: ErrorHandlerService,
    private teacherService: TeacherService
  ) {}

  ngOnInit() {
    this.loading = true;
    this.teacherService.getTeacherById(this.activatedRoute.snapshot.params['id']).subscribe({
      next: response => {
        const b = response.body ?? {};
        this.teacher = new TeacherPreviewModel(b.id, b.email, b.image, b.name ?? b.full_name, b.user_id, b.accr_number, b.status);
      },
      error: err => {
        this.errorHandlerService.handleRequestError(err);
        this.loading = false;
      },
      complete: () => { this.loading = false; }
    });
  }
}
