import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ErrorHandlerService } from '../../@services/error-handler.service';
import { TeacherService } from '../../@services/teacher.service';
import { AuthService } from '../../@services/auth.service';
import { UserDataService } from '../../@services/user-data.service';
import { TeacherPreviewModel } from '../../@shared/models/teacher-preview.model';
import { CoursePreviewModel } from '../../@shared/models/course-preview.model';
import { TeacherPreviewComponent } from './teacher-preview/teacher-preview.component';
import { VoteForTeacherComponent } from './vote-for-teacher/vote-for-teacher.component';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatProgressBarModule],
  templateUrl: './teachers.component.html',
  styleUrl: './teachers.component.scss'
})
export class TeachersComponent implements OnInit {
  loading = false;
  totalTeachers = 0;
  teachers = new Array<TeacherPreviewModel>();
  successfulUpdate = false;
  successfulUpdateMessage = '';
  isLogged = false;
  user: any;

  constructor(
    private dialog: MatDialog,
    private errorHandlerService: ErrorHandlerService,
    private router: Router,
    private teacherService: TeacherService,
    private authService: AuthService,
    private userService: UserDataService) { }

  ngOnInit() {
    this.isLogged = this.authService.isAuthenticated();
    this.getTeachers();
    if (this.isLogged) { this.getUserByToken(); }
  }

  getUserByToken() {
    this.userService.getUserByToken().subscribe({
      next: response => { this.user = response?.body ?? response; },
      error: err => console.log(err)
    });
  }

  goToTeacher(teacherId: string | undefined) {
    this.router.navigate(['/teachers', teacherId ?? '']);
  }

  notVotedYet(teacherId: string | undefined): boolean {
    const starred: any[] = this.user?.starredTeachers ?? [];
    return !starred.some(t => t.Id === teacherId || t.id === teacherId);
  }

  showTeacher(teacherId: string | undefined) {
    const teacher = this.teachers.find(t => t.Id === teacherId);
    this.dialog.open(TeacherPreviewComponent, {
      width: '80vw',
      maxHeight: '100vh',
      data: { model: teacher }
    });
  }

  voteForTeacher(teacherId: string | undefined) {
    const teacherName = this.teachers.find(t => t.Id === teacherId)?.Name ?? '';
    const dialogRef = this.dialog.open(VoteForTeacherComponent, {
      width: '80vw',
      maxHeight: '100vh',
      data: { model: { TeacherName: teacherName } }
    });
    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed !== true) { return; }
      this.loading = true;
      this.teacherService.voteForTeacher({ TeacherId: teacherId }).subscribe({
        next: () => {
          this.loading = false;
          this.successfulUpdate = true;
          this.successfulUpdateMessage = `You have successfully starred ⭐ for ${teacherName}!`;
        },
        error: err => {
          this.loading = false;
          this.errorHandlerService.handleRequestError(err);
        }
      });
    });
  }

  getTeachers() {
    this.loading = true;
    this.teacherService.getTeachers().subscribe({
      next: response => {
        (response.body ?? []).forEach((element: any) => {
          this.teachers.push({
            Id: element.id || '',
            Email: element.email,
            Image: element.image || '',
            Name: element.name || '',
            UserId: element.user_id || '',
            AccrNumber: element.accr_number,
            Status: element.status || '',
            CreatedOn: element.created_on || '',
            ModifiedOn: element.modified_on || '',
            Courses: (element.courses as Array<CoursePreviewModel>) || [],
            Stars: element.stars || 0
          } as TeacherPreviewModel);
        });
      },
      error: err => {
        this.loading = false;
        this.errorHandlerService.handleRequestError(err);
      },
      complete: () => {
        this.totalTeachers = this.teachers.length;
        this.loading = false;
      }
    });
  }

  dismiss() {
    this.successfulUpdate = false;
  }
}
