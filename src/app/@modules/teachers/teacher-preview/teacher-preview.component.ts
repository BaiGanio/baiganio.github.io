import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BaseDialogData } from '../../../@shared/interfaces/base-dialog.interface';
import { TeacherPreviewModel } from '../../../@shared/models/teacher-preview.model';

@Component({
  selector: 'app-teacher-preview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './teacher-preview.component.html',
  styleUrl: './teacher-preview.component.scss'
})
export class TeacherPreviewComponent implements OnInit {
  teacher!: TeacherPreviewModel;

  constructor(
    public dialogRef: MatDialogRef<TeacherPreviewComponent>,
    @Inject(MAT_DIALOG_DATA) public data: BaseDialogData,
  ) { }

  ngOnInit() {
    this.teacher = this.data.model;
  }

  onRejectClick() {
    this.dialogRef.close();
  }
}
