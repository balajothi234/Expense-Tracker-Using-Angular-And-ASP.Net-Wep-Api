import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl='https://localhost:7090/api/auth';
  constructor(private http:HttpClient,private router:Router){}

  signup(userData:any):Observable<any>{
    return this.http.post(`${this.baseUrl}/signup`, userData);
  }
  login(userData:any):Observable<any>{
    return this.http.post(`${this.baseUrl}/login`,userData);
  }
  logout(){
    localStorage.removeItem('user');
    this.router.navigate(["/login"]);
  }
  //   isLoggedIn(): boolean {
  //   return !!localStorage.getItem('user');
  // }
  getCurrentUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

  isLoggedIn(): boolean {
  const user = localStorage.getItem('user');
  if (!user) return false;

  try {
    JSON.parse(user);
    return true;
  } catch {
    return false;
  }
}

}
