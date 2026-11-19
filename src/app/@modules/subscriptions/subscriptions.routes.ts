import { Routes } from '@angular/router';
import { SubscriptionsComponent } from './subscriptions.component';
import { MySubscriptionsComponent } from './my-subscriptions/my-subscriptions.component';

export const SUBSCRIPTIONS_ROUTES: Routes = [
  { path: '', component: SubscriptionsComponent },
  { path: 'preview', component: MySubscriptionsComponent },
  { path: ':token', component: SubscriptionsComponent },
];
