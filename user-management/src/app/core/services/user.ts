import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../../models/user';
@Injectable({ providedIn: 'root' })
export class UserService {
  private api = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  getUsers(page: number, limit: number) {
    return this.http.get<User[]>(`${this.api}?_page=${page}&_limit=${limit}`, {
      observe: 'response',
    });
  }

  addUser(user: User) {
    return this.http.post(this.api, user);
  }

  updateUser(id: number, user: User) {
    return this.http.put(`${this.api}/${id}`, user);
  }

  deleteUser(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
