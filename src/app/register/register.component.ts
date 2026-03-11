import { Component } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../user';
import { UserService } from '../user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styles: [
  ]
})
export class RegisterComponent {
  submitted = false;
  isSaving = false;
  saveErrorMessage = '';

  nonNumericUsernameValidator(control: AbstractControl): ValidationErrors | null {
    const value = String(control.value ?? '').trim();

    if (!value) {
      return null;
    }

    return /^\d+$/.test(value) ? { numericOnly: true } : null;
  }

  registerForm = this.fb.nonNullable.group({
    username: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(35),
        this.nonNumericUsernameValidator
      ]
    ],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private userService: UserService, private router: Router) {}

  hasFieldError(fieldName: 'username' | 'email' | 'password', errorKey: string): boolean {
    const control = this.registerForm.controls[fieldName];
    return (control.touched || this.submitted) && control.hasError(errorKey);
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const user: User = this.registerForm.getRawValue();
    this.isSaving = true;
    this.saveErrorMessage = '';

    this.userService.createUser(user).subscribe({
      next: () => {
        this.isSaving = false;
        this.router.navigate(['/users']);
      },
      error: (error: HttpErrorResponse) => {
        this.isSaving = false;
        if (error.status === 0) {
          this.saveErrorMessage = 'Backend/API is offline. Start MongoDB and run: npm run server.';
          return;
        }

        this.saveErrorMessage = error?.error?.message || 'Could not save user to MongoDB.';
      }
    });
  }

}
