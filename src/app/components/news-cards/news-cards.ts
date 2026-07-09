import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-news-cards',
  imports: [],
  templateUrl: './news-cards.html',
  styleUrl: './news-cards.css',
})
export class NewsCards {
  @Input() image = '';
  @Input() imageAlt = '';
  @Input() title = '';
  @Input() description = '';
  @Input() link = '#';
}
