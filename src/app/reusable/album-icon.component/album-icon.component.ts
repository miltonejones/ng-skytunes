import { Component, Input, OnInit, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';

@Component({
  selector: 'app-album-icon',
  imports: [],
  templateUrl: './album-icon.component.html',
  styleUrl: './album-icon.component.scss',
})
export class AlbumIconComponent implements OnInit {
  @Input() src: string = '';

  source = signal(environment.DEFAULT_ALBUM_IMAGE);

  ngOnInit(): void {
    this.loadImage();
  }

  loadImage() {
    const im = new Image();
    im.onload = () => {
      this.source.set(this.src);
    };
    im.src = this.src;
  }
}
