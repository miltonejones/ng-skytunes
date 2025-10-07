import { Component, inject, Input, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment.development';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent implements OnInit, OnChanges {
  @Input() title: string = 'Loading...';
  @Input() caption: string = '';
  @Input() image: string = '';
  @Input() id: number = 0;
  @Input() baseRoute = '';

  source = signal(environment.DEFAULT_GRID_IMAGE);

  private router = inject(Router);

  ngOnInit(): void {
    this.loadImage();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['image'] && !changes['image'].firstChange) {
      const newUrl = changes['image'].currentValue;
      if (newUrl) {
        this.loadImage();
      }
    }
  }

  loadImage() {
    const im = new Image();
    im.onload = () => {
      this.source.set(this.image);
    };
    im.src = this.image;
  }

  gotoPage(id: number) {
    this.router.navigate([this.baseRoute, id]);
  }
}
