import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { SubscriptionPreviewModel } from '../../@shared/models/subscription-preview.model';
import { SubscriptionService } from '../../@services/subscription.service';
import { UserDataService } from '../../@services/user-data.service';
import { AuthService } from '../../@services/auth.service';
import { ErrorHandlerService } from '../../@services/error-handler.service';
import { SubscriptionPreviewComponent } from './subscription-preview/subscription-preview.component';

@Component({
  selector: 'app-subscriptions',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatProgressBarModule],
  templateUrl: './subscriptions.component.html',
  styleUrl: './subscriptions.component.scss'
})
export class SubscriptionsComponent implements OnInit {
  loading = false;
  subscriptions = new Array<SubscriptionPreviewModel>();
  shouldLog = false;
  failedConfirmation = false;
  notificationRequest = false;
  isUserConfirmingSubscription = false;
  storedUser: any;
  isInitMsg = true;

  constructor(
    private errorHandlerService: ErrorHandlerService,
    private authService: AuthService,
    private router: Router,
    private subscriptionsService: SubscriptionService,
    private userDataService: UserDataService,
    private route: ActivatedRoute,
    private dialog: MatDialog,
  ) {}

  ngOnInit() {
    this.loading = true;
    if (this.route.snapshot.params['token']) {
      this.confirmSubscription();
    }
    if (this.authService.isAuthenticated() && this.storedUser === undefined) {
      this.storedUserInit();
    }
    this.subscriptionsInit();
  }

  private subscriptionsInit() {
    this.subscriptionsService.getAllSubscriptions().subscribe({
      next: (response: any[]) => {
        response.forEach(element => {
          this.subscriptions.push({
            Id: element.id,
            Type: element.type,
            Description: element.description,
            IsActive: element.isActive,
            Image: element.imgUrl,
            TotalSubscribers: element.totalSubscribers,
            ConfirmedSubscribers: element.confirmedSubscribers,
            PendingSubscribers: element.pendingSubscribers,
            CancelledSubscribers: element.cancelledSubscribers,
            CreatedOn: element.createdOn,
            ModifiedOn: element.modifiedOn
          } as SubscriptionPreviewModel);
        });
      },
      error: err => {
        this.errorHandlerService.handleRequestError(err);
        this.loading = false;
      },
      complete: () => { this.loading = false; this.isInitMsg = false; }
    });
  }

  private storedUserInit() {
    this.userDataService.getUserByToken().subscribe({
      next: response => {
        const u = response?.body ?? response;
        this.storedUser = { Id: u?.id ?? u?.Id, Subscriptions: u?.subscriptions ?? u?.Subscriptions, Roles: u?.roles ?? u?.Roles };
      },
      error: err => this.errorHandlerService.handleRequestError(err)
    });
  }

  goToMySubscriptions() {
    this.router.navigate(['/subscriptions/preview']);
  }

  sendRequest(id?: string) {
    if (!this.authService.isAuthenticated()) {
      this.shouldLog = true;
      return;
    }
    this.loading = true;
    this.subscriptionsService.sendRequestForSub({ Id: id }).subscribe({
      next: () => { this.notificationRequest = true; },
      error: err => {
        this.loading = false;
        this.errorHandlerService.handleRequestError(err);
      },
      complete: () => {
        this.loading = false;
        this.subscriptions = [];
        this.storedUserInit();
        this.subscriptionsInit();
      }
    });
  }

  private confirmSubscription() {
    const token = this.route.snapshot.params['token'];
    this.subscriptionsService.confirmRequestForSub(token).subscribe({
      next: () => { this.isUserConfirmingSubscription = true; },
      error: err => {
        this.failedConfirmation = true;
        this.errorHandlerService.handleRequestError(err);
      }
    });
  }

  getSubscriptionPreview(subscriptionId?: string) {
    const subscription = this.subscriptions.find(s => s.Id === subscriptionId);
    this.dialog.open(SubscriptionPreviewComponent, { data: { model: subscription } });
  }

  private userStatus(sId?: string): string | undefined {
    const subs: any[] = this.storedUser?.Subscriptions ?? [];
    return subs.find(s => s.id === sId)?.status;
  }

  isConfirmed(sId?: string): boolean { return this.userStatus(sId) === 'Confirmed'; }
  isWaitingForConfirmation(sId?: string): boolean { return this.userStatus(sId) === 'WaitingForConfirmation'; }
  showRequest(sId?: string): boolean { return !this.isConfirmed(sId) && !this.isWaitingForConfirmation(sId); }
  showPreview(sId?: string): boolean { return !this.showRequest(sId); }

  getTotalSubscribers(sId?: string): number {
    return this.subscriptions.find(s => s.Id === sId)?.TotalSubscribers ?? 0;
  }

  dismiss() {
    this.isUserConfirmingSubscription = false;
    this.notificationRequest = false;
    this.shouldLog = false;
  }
}
