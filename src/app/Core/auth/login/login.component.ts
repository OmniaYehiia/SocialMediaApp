import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { log } from 'node:console';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  successMsg: string = '';
  errorMsg: string = '';
  isLoading: boolean = false;

  // loginForm: FormGroup = new FormGroup({
  //   email: new FormControl(null, [Validators.required, Validators.email]),
  //   password: new FormControl(null, [Validators.required]),
  // });

  loginForm: FormGroup = this.fb.group({
    email: [null, [Validators.required, Validators.email]],
    password: [null, [Validators.required]],
  });

  signIn() {
    // console.log(this.loginForm.value);
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.authService.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          if (res.success) {
            console.log(res);
            this.errorMsg = '';
            this.successMsg = res.message;
            this.isLoading = false;

            localStorage.setItem('token', res.data.token);
          }
        },
        error: (err) => {
          console.log(err);
          this.successMsg = '';
          this.errorMsg = err.error.message;
          this.isLoading = false;
        },
        complete: () => {
          setTimeout(() => {
            this.router.navigate(['/home']);
          }, 1000);
        },
      });
    }
  }
}
