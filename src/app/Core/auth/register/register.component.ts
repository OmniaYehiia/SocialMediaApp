import { AuthService } from './../../services/auth/auth.service';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { error, log } from 'node:console';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  successMsg: string = '';
  errorMsg: string = '';
  isLoading: boolean = false;

  // registerForm: FormGroup = new FormGroup(
  //   {
  //     name: new FormControl(null, [
  //       Validators.required,
  //       Validators.minLength(3),
  //       Validators.maxLength(20),
  //     ]),
  //     username: new FormControl(null),
  //     email: new FormControl(null, [Validators.required, Validators.email]),
  //     dateOfBirth: new FormControl(null, [Validators.required]),
  //     gender: new FormControl('', [Validators.required]),
  //     password: new FormControl(null, [
  //       Validators.required,
  //       Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[#?!@$%^&*-]).{8,}$/),
  //     ]),
  //     rePassword: new FormControl(null, [
  //       Validators.required,
  //       Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[#?!@$%^&*-]).{8,}$/),
  //     ]),
  //   },
  //   { validators: this.confirmPassword },
  // );

  registerForm: FormGroup = this.fb.group(
    {
      name: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      username: [null],
      email: [null, [Validators.required, Validators.email]],
      dateOfBirth: [null, [Validators.required]],
      gender: ['', [Validators.required]],
      password: [
        null,
        [
          Validators.required,
          Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[#?!@$%^&*-]).{8,}$/),
        ],
      ],
      rePassword: [null, [Validators.required]],
    },
    { validators: this.confirmPassword },
  );

  signUp() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.authService.signUp(this.registerForm.value).subscribe({
        next: (res) => {
          if (res.success) {
            console.log(res);
            this.errorMsg = '';
            this.successMsg = res.message;
            this.isLoading = false;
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
            this.router.navigate(['/login']);
          }, 1000);
        },
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }

  confirmPassword(group: any) {
    let passwordValue = group.get('password').value;
    let rePasswordValue = group.get('rePassword').value;

    if (passwordValue === rePasswordValue) {
      return null;
    } else {
      return { mismatch: true };
    }
  }
}
