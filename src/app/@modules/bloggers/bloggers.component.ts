import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { BloggersService } from '../../@services/bloggers.service';
import { ErrorHandlerService } from '../../@services/error-handler.service';

@Component({
  selector: 'app-bloggers',
  standalone: true,
  imports: [CommonModule, RouterModule, MatProgressBarModule, MatButtonModule],
  templateUrl: './bloggers.component.html',
  styleUrl: './bloggers.component.scss'
})
export class BloggersComponent implements OnInit {
  bloggers: any[] = [];
  loading = false;

  constructor(
    private bloggerService: BloggersService,
    private errorHandlerService: ErrorHandlerService,
  ) { }

  ngOnInit() {
    this.loading = true;
    this.bloggerService.getBloggers().subscribe({
      next: response => { (response.body ?? []).forEach((b: any) => this.bloggers.push(b)); },
      error: err => { this.errorHandlerService.handleRequestError(err); this.loading = false; },
      complete: () => { this.loading = false; }
    });
  }

  getTotalPosts(posts: any[] | null | undefined) {
    return posts?.length ?? 0;
  }
}
