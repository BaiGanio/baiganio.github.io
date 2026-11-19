import { Routes } from '@angular/router';
import { BloggersComponent } from './bloggers.component';
import { BloggerComponent } from './blogger/blogger.component';

export const BLOGGERS_ROUTES: Routes = [
  { path: '', component: BloggersComponent },
  { path: ':id', component: BloggerComponent },
];
