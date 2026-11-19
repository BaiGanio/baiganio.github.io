import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ErrorHandlerService } from '../../../@services/error-handler.service';
import { SubscriptionService } from '../../../@services/subscription.service';
import { UserSubscriptionPreviewComponent } from '../user-subscription-preview/user-subscription-preview.component';
import { BloggerSubscriptionPreviewComponent } from '../blogger-subscription-preview/blogger-subscription-preview.component';
import { BloggerSubscriptionDetailsComponent } from '../blogger-subscription-details/blogger-subscription-details.component';

@Component({
  selector: 'app-my-subscriptions',
  standalone: true,
  imports: [CommonModule, MatTabsModule, MatProgressBarModule, UserSubscriptionPreviewComponent, BloggerSubscriptionPreviewComponent, BloggerSubscriptionDetailsComponent],
  templateUrl: './my-subscriptions.component.html',
  styleUrl: './my-subscriptions.component.scss'
})
export class MySubscriptionsComponent implements OnInit {
  subscriptions: any[] | undefined;
  loading = false;
  activeTab = 1;

  constructor(
    private errorHandlerService: ErrorHandlerService,
    private subscriptionService: SubscriptionService,
    private router: Router,
  ) { }

  ngOnInit() {
    this.loading = true;
    this.subscriptionService.getUserActiveSubscriptions().subscribe({
      next: response => { this.subscriptions = response.body ?? []; },
      error: err => { this.errorHandlerService.handleRequestError(err); this.loading = false; },
      complete: () => { this.loading = false; }
    });
  }

  getSubscription() {
    this.router.navigate(['/subscriptions']);
  }

  getUserSubscription(sId: string): any {
    return this.subscriptions?.find(s => s.id === sId);
  }
}
