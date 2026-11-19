import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../@services/auth.service';

// Sign-up happens on the Keycloak page. This page only sends the user there.
@Component({
  selector: 'app-register',
  imports: [],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent implements OnInit {
  constructor(private authService: AuthService) { }

  ngOnInit() { this.authService.register(); }
}
