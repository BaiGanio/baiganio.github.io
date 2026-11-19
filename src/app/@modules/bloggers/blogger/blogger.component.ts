import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { BloggersService } from '../../../@services/bloggers.service';
import { ErrorHandlerService } from '../../../@services/error-handler.service';

@Component({
  selector: 'app-blogger',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  templateUrl: './blogger.component.html',
  styleUrl: './blogger.component.scss'
})
export class BloggerComponent implements OnInit {
  loading = false;
  blogger: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private bloggerService: BloggersService,
    private errorHandlerService: ErrorHandlerService
  ) { }

  ngOnInit(): void {
    const bloggerId = this.route.snapshot.params['id'];
    if (bloggerId && this.isGuid(bloggerId)) {
      this.loading = true;
      this.bloggerService.getById(bloggerId).subscribe({
        next: response => { this.blogger = response.body; },
        error: err => { this.errorHandlerService.handleRequestError(err); this.loading = false; },
        complete: () => { this.loading = false; }
      });
    } else {
      this.router.navigate(['/not-found']);
    }
  }

  private isGuid(value: string): boolean {
    return /[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}/i.test(value);
  }
}
