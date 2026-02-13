import { ChangeDetectionStrategy, Component, computed, effect, inject, OnDestroy, signal } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MENU_SECTIONS, MenuSection, selectableMenuItem } from '../../mock/menu.mock';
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
export class MenuList implements OnDestroy  {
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
    return this.form.get('items') as FormArray<FormGroup>;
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
      const key = `${this.currentCategory()}:${item.id}`;
      const isSelected = this.selectedStore.has(key);

      arr.push(this.fb.group({
        selected: isSelected,
        value: item.value,
        id: item.id
      }))
    }

    this.updateSummaryFromArray();
  }

  private resubscribe() {
    this.itemsSub?.unsubscribe();

    this.itemsSub =  merge(...this.itemsArray.controls.map((ctrl: FormGroup) => {
      return ctrl.get('selected')!.valueChanges.pipe(
        map((selected) => {
          return {
            selected: !!selected,
            value: ctrl.get('value')!.value,
            id: ctrl.get('id')!.value
          }
        })
      )
    })).subscribe((itemInfo: selectableMenuItem) => {
      const key = `${this.currentCategory()}:${itemInfo.id}`;
      if(itemInfo.selected) {
        this.selectedStore.add(key)
      } else {
        this.selectedStore.delete(key)
      }
       this.updateSummaryFromArray();
    })
  }

  protected changeCategory(newCategory: string):void {
    this.currentCategory.set(newCategory);
  }

  private updateSummaryFromArray() {
  const values = this.itemsArray.getRawValue() as { selected: boolean; value: number; id: string }[];
  const count = values.filter(v => v.selected).length;
  const sum = values.reduce((acc, v) => acc + (v.selected ? v.value : 0), 0);
  this.itemsCountService.setSummary(count, sum);
  }

  ngOnDestroy(): void {
    this.itemsSub?.unsubscribe();
  }
}
