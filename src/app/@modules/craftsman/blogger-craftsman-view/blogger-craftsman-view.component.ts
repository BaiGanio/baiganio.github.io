import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-blogger-craftsman-view',
  standalone: true,
  templateUrl: './blogger-craftsman-view.component.html'
})
export class BloggerCraftsmanViewComponent implements OnInit {
  formData!: UntypedFormGroup;

  ngOnInit(): void {
    this.formData = new UntypedFormGroup({
      nickname: new UntypedFormControl(''),
      email: new UntypedFormControl(''),
      facebookUrl: new UntypedFormControl(''),
      githubUrl: new UntypedFormControl('')
    });
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.formData.controls[controlName].hasError(errorName);
  }

  onDismiss() {
    this.formData.reset();
  }
}
