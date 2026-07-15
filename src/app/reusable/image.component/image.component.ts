import { Component, Input, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-image',
  imports: [],
  templateUrl: './image.component.html',
  styleUrl: './image.component.scss',
})
export class ImageComponent implements OnInit, OnChanges {
  @Input() src: string | undefined = '';
  @Input() alt: string | undefined = '';
  @Input() className: string = 'audio-image';
  @Input() defaultImage: string = environment.DEFAULT_GRID_IMAGE;

  source = signal(environment.DEFAULT_GRID_IMAGE);

  ngOnInit(): void {
    this.loadImage();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.loadImage();
  }

  loadImage() {
    if (!this.src) return;

    const im = new Image();
    im.onload = () => {
      this.source.set(this.src!);
    };
    im.onerror = () => {
      this.source.set(this.defaultImage);
    };
    im.src = this.src;
  }
}
