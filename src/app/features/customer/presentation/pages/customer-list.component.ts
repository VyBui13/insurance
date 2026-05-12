import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CustomerRepository } from '../../domain/repositories/customer.repository';
import { Customer } from '../../domain/entities/customer.entity';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule],
  template: `
    <div class="p-4">
      <h1 class="text-2xl font-bold mb-4">Customer Management</h1>
      <p-table [value]="customers()" [rows]="10" [paginator]="true" class="w-full">
        <ng-template pTemplate="header">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-customer>
          <tr>
            <td>{{ customer.name }}</td>
            <td>{{ customer.email }}</td>
            <td>{{ customer.phone }}</td>
            <td>
              <p-button icon="pi pi-pencil" class="mr-2" severity="secondary"></p-button>
              <p-button icon="pi pi-trash" severity="danger"></p-button>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomerListComponent {
  private readonly customerRepo = inject(CustomerRepository);

  protected readonly customers = signal<Customer[]>([]);

  constructor() {
    this.loadCustomers();
  }

  private loadCustomers(): void {
    this.customerRepo.getCustomers().subscribe((data) => {
      this.customers.set(data);
    });
  }
}
