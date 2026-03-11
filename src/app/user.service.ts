import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './user';

export interface UserListItem {
  id: string;
  username: string;
  email: string;
  createdAt: string;
}

export interface UserUpdatePayload {
  username: string;
  email: string;
  password?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly apiUrl = 'http://localhost:3000/api/users';

  constructor(private http: HttpClient) {}

  createUser(user: User): Observable<UserListItem> {
    return this.http.post<UserListItem>(this.apiUrl, user);
  }

  getUsers(): Observable<UserListItem[]> {
    return this.http.get<UserListItem[]>(this.apiUrl);
  }

  updateUser(id: string, payload: UserUpdatePayload): Observable<UserListItem> {
    return this.http.put<UserListItem>(`${this.apiUrl}/${id}`, payload);
  }

  deleteUser(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
