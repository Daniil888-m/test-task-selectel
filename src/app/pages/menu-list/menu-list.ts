import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MENU_SECTIONS, MenuSection } from '../../mock/menu.mock';

@Component({
  selector: 'app-menu-list',
  imports: [ReactiveFormsModule],
  templateUrl: './menu-list.html',
  styleUrl: './menu-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MenuList {
  private fb = inject(FormBuilder);

  protected currentCategory = signal<string>('landing');
  protected items = signal<MenuSection[]>(MENU_SECTIONS);
  protected currentItems = computed(() => this.items().find((item) => item.id === this.currentCategory()) ?? this.items()[0]);

  protected form = computed(() => this.fb.group({
    items: this.fb.array(
      this.currentItems().items.map(()=>this.fb.control(false))
    )
  }
  ));

  protected changeCategory(newCategory: string):void {
    this.currentCategory.set(newCategory);
  }
}
