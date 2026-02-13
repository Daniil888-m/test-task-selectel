import {  Injectable, signal } from '@angular/core';

@Injectable()
export class ItemsCountService {
  public selectedCount = signal<number>(0);
  public selectedPrice = signal<number>(0);

  public setSummary(count: number, sum: number) {
    this.selectedCount.set(count);
    this.selectedPrice.set(sum);
  }

}
