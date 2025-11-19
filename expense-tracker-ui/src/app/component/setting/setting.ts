import { LiveAnnouncer } from '@angular/cdk/a11y';
import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatChipInputEvent, MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-setting',
  imports: [    MatCard,MatInputModule,MatFormFieldModule,MatChipsModule,
        MatButtonModule,
    MatFormFieldModule,
    MatChipsModule,
    ReactiveFormsModule
    ,MatIconModule,MatIcon],
  templateUrl: './setting.html',
  styleUrl: './setting.css',
})
export class Setting {
 readonly reactiveKeywords = signal(['groceries', 'transport', 'food', 'other']);
  readonly formControl = new FormControl(['angular']);
  announcer = inject(LiveAnnouncer);
  removeReactiveKeyword(keyword: string) {
  this.reactiveKeywords.update(keywords => {
    const index = keywords.indexOf(keyword);
      if (index < 0) {
        return keywords;
      }
      keywords.splice(index, 1);
      this.announcer.announce(`removed ${keyword} from reactive form`);
      return [...keywords];
    });
  }
   addReactiveKeyword(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();
    if (value) {
      this.reactiveKeywords.update(keywords => [...keywords, value]);
      this.announcer.announce(`added ${value} to reactive form`);
    }
    event.chipInput!.clear();
}
}
