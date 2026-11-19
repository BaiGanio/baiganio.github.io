import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { BaseDialogData } from '../../../@shared/interfaces/base-dialog.interface';

@Component({
  selector: 'app-vote-for-teacher',
  standalone: true,
  imports: [MatButtonModule, MatCardModule],
  templateUrl: './vote-for-teacher.component.html',
  styleUrl: './vote-for-teacher.component.scss'
})
export class VoteForTeacherComponent {
  constructor(
    public dialogRef: MatDialogRef<VoteForTeacherComponent>,
    @Inject(MAT_DIALOG_DATA) public data: BaseDialogData,
  ) { }

  dismiss() { this.dialogRef.close(); }
  vote() { this.dialogRef.close(true); }
}
