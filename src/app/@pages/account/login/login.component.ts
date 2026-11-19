import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../../@services/auth.service';

// Login happens on the Keycloak page. This page only sends the user there.
@Component({
  selector: 'app-login',
  imports: [TranslateModule],
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  constructor(private authService: AuthService) { }

  ngOnInit() { this.authService.login(); }
}
