import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { CustomerRepository } from '../../domain/repositories/customer.repository';
import { Customer } from '../../domain/entities/customer.entity';

@Injectable({
  providedIn: 'root'
})
export class CustomerApiService extends CustomerRepository {
  private readonly API_URL = 'https://api.example.com/customers';

  constructor(private http: HttpClient) {
    super();
  }

  getCustomers(): Observable<Customer[]> {
    // For demonstration, returning mock data if http fails or just mock
    return of([
      { id: '1', name: 'John Doe', email: 'john@example.com', phone: '123456789' },
      { id: '2', name: 'Jane Doe', email: 'jane@example.com', phone: '987654321' }
    ]);
    // return this.http.get<Customer[]>(this.API_URL);
  }

  getCustomerById(id: string): Observable<Customer | null> {
    return of(null);
  }

  saveCustomer(customer: Customer): Observable<void> {
    return of(void 0);
  }
}
