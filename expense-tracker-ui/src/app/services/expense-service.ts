import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  private baseUrl = 'https://localhost:7090/api/expense';

  constructor(private http: HttpClient) {}

  addExpense(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/add`, data);
  }

  getExpenses(email: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/get/${email}`);
  }

  deleteExpense(id: number) {
    return this.http.delete(`${this.baseUrl}/delete/${id}`);
  }
}
