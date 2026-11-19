import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
import { StudentPreviewModel } from '../../../@shared/models/student-preview.model';
import { StudentService } from '../../../@services/student.service';
import { AuthService } from '../../../@services/auth.service';
@Component({
  selector: 'app-student-info',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './student-info.component.html',
  styleUrls: ['./student-info.component.scss']
})
export class StudentInfoComponent implements OnInit {
  studentDashForm: UntypedFormGroup;
  studentInfo =  new StudentPreviewModel();
  notificationFlagUpdateInfo = false;
  loading = false;
  errMsg = '';
  specialityList = ['Software Technologies & Design', 'Software Engeneering', 'Informatics', 'BIT', 'ITMOM', 'MI', 'MIIT'];
  groupsList = ['1A', '1B', '2A', '2B', '3A', '3B'];

  constructor(private fb: UntypedFormBuilder, private studentService: StudentService,
              private authService: AuthService) {
          this.studentDashForm = fb.group({
            // Validations
            studentUniversity: [null, Validators.required],
            studentGitHub: [null, Validators.required],
            studentFN: [null, Validators.required],
            studentSpeciality: [null, Validators.required],
            studentGroup: [null, Validators.required],
            studentYearOfStudy: [null, Validators.required],
            studentYearOfGraduating: [null, Validators.required]
          });
  }

  ngOnInit(): void {
      this.loading = true;
      this.studentService.getStudent().subscribe({
          next: response => {
                this.studentInfo = response.body;
                this.studentDashForm.controls['studentUniversity'].setValue(response.body.university, { onlySelf: true });
                this.studentDashForm.controls['studentGitHub'].setValue(response.body.gitHubProfileUrl, { onlySelf: true });
                this.studentDashForm.controls['studentFN'].setValue(response.body.facultyNumber, { onlySelf: true });
                this.studentDashForm.controls['studentSpeciality'].setValue(response.body.speciality, { onlySelf: true });
                this.studentDashForm.controls['studentGroup'].setValue(response.body.group, { onlySelf: true });
                this.studentDashForm.controls['studentYearOfStudy'].setValue(response.body.yearOfStudy, { onlySelf: true });
                this.studentDashForm.controls['studentYearOfGraduating'].setValue(response.body.yearOfGraduating, { onlySelf: true });
          },
          error: err => {
              console.log('getStudentInfo().subscription failed, in ngOnInit() method.\n\t\tCheck it! ' + err.message);
          },
          complete: () => {
              if (this.studentInfo.StudentStatus) {
                this.notificationFlagUpdateInfo = false;
              }
              this.loading = false;
          }
      });
  }

  updateStudentInfo() {
      this.loading = true;
      this.studentInfo.GitHubProfileUrl = this.studentDashForm.controls['studentGitHub'].value;
      this.studentInfo.University = this.studentDashForm.controls['studentUniversity'].value;
      this.studentInfo.FacultyNumber = this.studentDashForm.controls['studentFN'].value;
      this.studentInfo.Speciality = this.studentDashForm.controls['studentSpeciality'].value;
      this.studentInfo.Group = this.studentDashForm.controls['studentGroup'].value;
      this.studentInfo.YearOfStudy = this.studentDashForm.controls['studentYearOfStudy'].value;
      this.studentInfo.YearOfGraduating = this.studentDashForm.controls['studentYearOfGraduating'].value;

      this.studentService.updateStudent(this.studentInfo).subscribe({
          error: (error: any) => {
            this.processError(error);
            this.studentDashForm.markAsPristine();
            this.studentDashForm.markAsUntouched();
            this.loading = false;
          },
          complete: () => {
            this.notificationFlagUpdateInfo = true;
            this.studentDashForm.markAsPristine();
            this.studentDashForm.markAsUntouched();
            this.loading = false;
            setTimeout(() => {
                this.notificationFlagUpdateInfo = false;
            }, 3500);
          }
      });
  }

  processError(err: any) {
    this.errMsg = err.error;
    // $('#errMsg').toggleClass('d-none');
    // setTimeout(() => {
    //     this.errMsg = '';
    //     $('#errMsg').toggleClass('d-none');
    // }, 4000);
  }
}
