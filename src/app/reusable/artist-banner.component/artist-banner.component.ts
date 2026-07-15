import { Component, Input } from '@angular/core';
import { IArtistDetail } from '../../models/interfaces/structures';

@Component({
  selector: 'app-artist-banner',
  imports: [],
  templateUrl: './artist-banner.component.html',
  styleUrl: './artist-banner.component.scss',
})
export class ArtistBannerComponent {
  @Input() artistItem: IArtistDetail | null = null;
  @Input() labelName = '';
  @Input() titleName: string | undefined = '';
  @Input() trackCount = 0;
}
