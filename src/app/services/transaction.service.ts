import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})


export class TransactionService {
    private http = inject(HttpClient);
    private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

    getTransactions(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl).pipe(
            retry(2),
            catchError((error: HttpErrorResponse) => {
                console.error('Erreur lors de la récupération des transactions :', error.message);
                return of([]); // Retourne un tableau vide en cas d'erreur
            })
        );
    }

    addTransaction(data: any): Observable<any> {
        return this.http.post<any>(this.apiUrl, data);
    }
}
