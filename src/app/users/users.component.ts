import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { UserService, UserListItem } from '../user.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styles: []
})
export class UsersComponent implements OnInit {
  users: UserListItem[] = [];
  isLoading = true;
  errorMessage = '';
  actionMessage = '';
  isSaving = false;
  isDeleting = false;
  editingUserId: string | null = null;

  editForm = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(35)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['']
  });

  constructor(private userService: UserService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.isLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 0) {
          this.errorMessage = 'Backend/API is offline. Start MongoDB and run: npm run server.';
        } else {
          this.errorMessage = error?.error?.message || 'Could not load users.';
        }
        this.isLoading = false;
      }
    });
  }

  startEdit(user: UserListItem): void {
    this.editingUserId = user.id;
    this.editForm.setValue({
      username: user.username,
      email: user.email,
      password: ''
    });
    this.actionMessage = '';
    this.errorMessage = '';
  }

  cancelEdit(): void {
    this.editingUserId = null;
    this.editForm.reset({
      username: '',
      email: '',
      password: ''
    });
  }

  saveEdit(userId: string): void {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      this.errorMessage = 'Please fix the form errors before saving.';
      return;
    }

    const formValue = this.editForm.getRawValue();

    this.isSaving = true;
    this.errorMessage = '';
    this.actionMessage = '';

    this.userService.updateUser(userId, {
      username: formValue.username.trim(),
      email: formValue.email.trim(),
      password: formValue.password.trim() || undefined
    }).subscribe({
      next: () => {
        this.isSaving = false;
        this.actionMessage = 'User updated successfully.';
        this.cancelEdit();
        this.loadUsers();
      },
      error: (error: HttpErrorResponse) => {
        this.isSaving = false;
        if (error.status === 0) {
          this.errorMessage = 'Backend/API is offline. Start MongoDB and run: npm run server.';
        } else {
          this.errorMessage = error?.error?.message || 'Could not update user.';
        }
      }
    });
  }

  deleteUser(user: UserListItem): void {
    const confirmed = confirm(`Delete user ${user.username}?`);
    if (!confirmed) {
      return;
    }

    this.isDeleting = true;
    this.errorMessage = '';
    this.actionMessage = '';

    this.userService.deleteUser(user.id).subscribe({
      next: () => {
        this.isDeleting = false;
        this.actionMessage = 'User deleted successfully.';
        if (this.editingUserId === user.id) {
          this.cancelEdit();
        }
        this.loadUsers();
      },
      error: (error: HttpErrorResponse) => {
        this.isDeleting = false;
        if (error.status === 0) {
          this.errorMessage = 'Backend/API is offline. Start MongoDB and run: npm run server.';
        } else {
          this.errorMessage = error?.error?.message || 'Could not delete user.';
        }
      }
    });
  }
}
