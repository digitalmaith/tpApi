// dashboard.ts
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransactionService } from '../services/transaction.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private transactionService = inject(TransactionService);
  private fb = inject(FormBuilder);

  transactions = toSignal(this.transactionService.getTransactions());

  transactionForm = this.fb.group({
    title: ['', Validators.required],
    body: ['', Validators.required],
    userId: [1, Validators.required]
  });

  onSubmit(): void {
    if (this.transactionForm.invalid) {
      return;
    }

    this.transactionService.addTransaction(this.transactionForm.value)
      .subscribe({
        next: (response) => {
          console.log('Transaction créée :', response);
          this.transactionForm.reset();
        },
        error: (err) => {
          console.error('Erreur lors de la création :', err);
        }
      });
  }
}