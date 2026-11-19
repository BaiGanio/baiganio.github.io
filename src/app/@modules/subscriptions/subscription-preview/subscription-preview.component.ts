import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BaseDialogData } from '../../../@shared/interfaces/base-dialog.interface';
import { SubscriptionPreviewModel } from '../../../@shared/models/subscription-preview.model';

@Component({
  selector: 'app-subscription-preview',
  standalone: true,
  templateUrl: './subscription-preview.component.html',
  styleUrl: './subscription-preview.component.scss'
})
export class SubscriptionPreviewComponent implements OnInit {
  subscription!: SubscriptionPreviewModel;

  constructor(
    public dialogRef: MatDialogRef<SubscriptionPreviewComponent>,
    @Inject(MAT_DIALOG_DATA) public data: BaseDialogData
  ) { }

  ngOnInit() { this.subscription = this.data.model; }
  onRejectClick() { this.dialogRef.close(); }
}
