import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../@services/auth.service';
import { BloggersService } from '../../../@services/bloggers.service';
import { ErrorHandlerService } from '../../../@services/error-handler.service';

@Component({
  selector: 'app-blogger-subscription-preview',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './blogger-subscription-preview.component.html',
  styleUrl: './blogger-subscription-preview.component.scss'
})
export class BloggerSubscriptionPreviewComponent implements OnInit {
  formData: UntypedFormGroup;
  blogger: any;
  loading = false;

  constructor(
    private bloggerService: BloggersService,
    private errorHandlerService: ErrorHandlerService,
    private authService: AuthService,
  ) {
    this.formData = new UntypedFormGroup({
      nickname: new UntypedFormControl(''),
      email: new UntypedFormControl(''),
      facebookUrl: new UntypedFormControl(''),
      githubUrl: new UntypedFormControl('')
    });
  }

  ngOnInit(): void {
    if (this.authService.isAuthenticated() && this.blogger === undefined) {
      this.getByToken();
    }
  }

  private prepForm() {
    this.formData = new UntypedFormGroup({
      nickname: new UntypedFormControl(this.blogger?.nickname, Validators.maxLength(20)),
      email: new UntypedFormControl(this.blogger?.email, Validators.email),
      facebookUrl: new UntypedFormControl(''),
      githubUrl: new UntypedFormControl('')
    });
  }

  onDismiss() {
    this.formData.reset();
    this.prepForm();
  }

  onSubmit(data: any) {
    this.loading = true;
    this.bloggerService.update({ Nickname: data.nickname, Email: data.email, FacebookUrl: data.facebookUrl, GitHubUrl: data.githubUrl })
      .subscribe({
        next: () => this.getByToken(),
        error: err => { this.errorHandlerService.handleRequestError(err); this.loading = false; },
        complete: () => {
          this.formData.reset();
          this.prepForm();
          this.loading = false;
        }
      });
  }

  private getByToken() {
    this.bloggerService.getByToken().subscribe({
      next: response => { this.blogger = response.body; },
      error: err => this.errorHandlerService.handleRequestError(err),
      complete: () => this.prepForm()
    });
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.formData.controls[controlName].hasError(errorName);
  }
}
