import { ChangeDetectionStrategy, Component, computed, effect, inject, OnInit, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MENU_SECTIONS, MenuItem, MenuSection, selectableMenuItem } from '../../mock/menu.mock';
import { ItemsCountService } from './services/items-count.service';
import { map, merge, Subscription } from 'rxjs';

@Component({
  selector: 'app-menu-list',
  imports: [ReactiveFormsModule],
  templateUrl: './menu-list.html',
  styleUrl: './menu-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ItemsCountService]
})
export class MenuList  {
  private fb = inject(FormBuilder);

  protected itemsCountService = inject(ItemsCountService);
  protected currentCategory = signal<string>('landing');
  protected items = signal<MenuSection[]>(MENU_SECTIONS);
  protected currentItems = computed(() => this.items().find((item) => item.id === this.currentCategory()) ?? this.items()[0]);
  private itemsSub?: Subscription;

  protected form = this.fb.group({
    items: this.fb.array<FormGroup>([])
  });

  private get itemsArray(): FormArray<FormGroup> {
    return this.form.get('items') as FormArray;
  }

  private selectedStore = new Set<string>();

  constructor() {
    effect(() => {
      const section = this.currentItems();
      this.rebuildArray(section);
      this.resubscribe();
    })
  }

  private rebuildArray(section: MenuSection) {
    const arr = this.itemsArray;
    arr.clear();

    for (const item of section.items) {
      const key = `${item.id}`;
      const isSelected = this.selectedStore.has(key);

      arr.push(this.fb.group({
        selected: isSelected,
        value: item.value,
        id: item.id
      }))
    }
  }

  private resubscribe() {
    this.itemsSub?.unsubscribe();

    this.itemsSub =  merge(...this.itemsArray.controls.map((ctrl: FormGroup) => {
      return ctrl.get('selected')?.valueChanges.pipe(
        map((selected) => {
          return {
            selected: selected,
            value: ctrl.get('value')!.value,
            id: ctrl.get('id')!.value
          }
        })
      )
    })).subscribe((itemInfo: selectableMenuItem) => {
      if(itemInfo.selected) {
        this.selectedStore.add(`${itemInfo.id}`)
      } else {
        this.selectedStore.delete(`${itemInfo.id}`)
      }
      this.itemsCountService.changeItem(itemInfo);
    })
  }



  protected changeCategory(newCategory: string):void {
    this.currentCategory.set(newCategory);
  }
}
