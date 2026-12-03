import { Injectable, signal } from '@angular/core';
import { delay, map, Observable, of } from 'rxjs';
import { Product } from './product';

/**
 * Simulira backend. Metode vraćaju Observable (kao HttpClient),
 * pa se kasnije mogu zameniti pravim HTTP pozivima bez izmena u komponentama.
 */
@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly _products = signal<Product[]>([
    { code: 'MYTZ 123456', quantity: 100, floor: 1, section: 3 },
    { code: 'UK 13462', quantity: 12, floor: 1, section: 2 },
    { code: 'KOB 8472', quantity: 1, floor: 2, section: 1 },
    { code: 'XYZ 12345', quantity: 3, floor: 1, section: 2 },
    { code: 'ABC 12345', quantity: 5, floor: 2, section: 3 },
    { code: 'ABC 1234', quantity: 5, floor: 2, section: 3 },
    { code: 'ABC 123', quantity: 5, floor: 2, section: 3 },
    { code: 'DEF 12345', quantity: 8, floor: 1, section: 1 },
    { code: 'GHI 12345', quantity: 15, floor: 2, section: 2 },
    { code: 'JKL 12345', quantity: 20, floor: 1, section: 3 },
    { code: 'MNO 12345', quantity: 25, floor: 2, section: 1 },
    { code: 'PQR 12345', quantity: 30, floor: 1, section: 2 },
    { code: 'STU 12345', quantity: 35, floor: 2, section: 3 },
    { code: 'VWX 12345', quantity: 40, floor: 1, section: 1 },
    { code: 'YZA 12345', quantity: 45, floor: 2, section: 2 },
  ]);

  readonly products = this._products.asReadonly();

  add(product: Product): Observable<Product> {
    return of(product).pipe(
      delay(300),
      map((p) => {
        if (this._products().some((x) => x.code === p.code)) {
          throw new Error('Product with this code already exists.');
        }
        this._products.update((list) => [...list, p]);
        return p;
      }),
    );
  }

  update(product: Product): Observable<Product> {
    return of(product).pipe(
      delay(300),
      map((p) => {
        this._products.update((list) => list.map((x) => (x.code === p.code ? p : x)));
        return p;
      }),
    );
  }
}
