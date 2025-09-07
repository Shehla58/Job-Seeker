import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private usernameSubject = new BehaviorSubject<string>('Hafiz Huzaifa Ahmad');
  public username$ = this.usernameSubject.asObservable();

  constructor() { }

  setUsername(username: string) {
    this.usernameSubject.next(username);
  }

  getUsername(): string {
    return this.usernameSubject.value;
  }
}

