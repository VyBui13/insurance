import { Observable } from 'rxjs';
import { Customer } from '../entities/customer.entity';

export abstract class CustomerRepository {
  abstract getCustomers(): Observable<Customer[]>;
  abstract getCustomerById(id: string): Observable<Customer | null>;
  abstract saveCustomer(customer: Customer): Observable<void>;
}
