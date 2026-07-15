import { Component, EventEmitter, Input, OnInit, Output, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-horiz-card',
  imports: [],
  templateUrl: './horiz-card.component.html',
  styleUrl: './horiz-card.component.scss',
})
export class HorizCardComponent implements OnInit {
  @Input() title = '';
  @Input() src = '';
  @Input() caption = '';
  @Input() subcaption = '';
  @Output() cardClick = new EventEmitter<void>();
  source = signal(environment.DEFAULT_ALBUM_IMAGE);

  ngOnInit(): void {
    this.loadImage();
  }

  execClick() {
    this.cardClick.emit();
  }

  loadImage() {
    if (this.src) {
      const im = new Image();
      const src: string = this.src;

      im.onload = () => {
        this.source.set(src);
      };
      im.src = src;
    }
  }
}
