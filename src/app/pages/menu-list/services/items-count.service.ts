import {  Injectable, signal } from '@angular/core';
import { MENU_SECTIONS, MenuSection, selectableMenuItem } from '../../../mock/menu.mock';

@Injectable()
export class ItemsCountService {
  public selectedCount = signal<number>(0);
  public selectedPrice = signal<number>(0);

  public changeItem(itemInfo: selectableMenuItem) {
    if(itemInfo.selected) {
      this.selectedCount.update((prevCount) => ++prevCount);
      this.selectedPrice.update((prevPrice) => prevPrice + itemInfo.value);
    } else {
      this.selectedCount.update((prevCount) => --prevCount);
      this.selectedPrice.update((prevPrice) => prevPrice - itemInfo.value);
    }

    console.log(itemInfo, this.selectedCount())

  }

}
