import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { TuneService } from '../../services/tune.service';
import { IAlbumDetail, IArtistDetail, ITrackItem } from '../../models/interfaces/structures';
import { TrackListComponent } from '../../reusable/track-list.component/track-list.component';
import { CardComponent } from '../../reusable/card.component/card.component';

@Component({
  selector: 'app-search-result.component',
  imports: [TrackListComponent, CardComponent],
  templateUrl: './search-result.component.html',
  styleUrl: './search-result.component.scss',
})
export class SearchResultComponent {
  private routeSub: Subscription = new Subscription();
  route = inject(ActivatedRoute);
  tuneService = inject(TuneService);
  musicItems = signal<ITrackItem[]>([]);
  artistItems = signal<IArtistDetail[]>([]);
  albumItems = signal<IAlbumDetail[]>([]);
  isLoaded = signal(true);
  totalCount: number = 0;

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  ngOnInit(): void {
    this.routeSub = this.route.params.subscribe((params) => {
      const param = params['param'];
      this.searchMusic(param);
    });
  }

  searchMusic(param: string) {
    this.tuneService.getSearchResults('music', param).subscribe((res) => {
      this.musicItems.set(res.records);
      this.totalCount = res.records.length;
      this.searchArtist(param);
    });
  }
  searchArtist(param: string) {
    this.tuneService.getSearchResults('artist', param).subscribe((res) => {
      this.artistItems.set(res.records);
      this.searchAlbum(param);
    });
  }
  searchAlbum(param: string) {
    this.tuneService.getSearchResults('album', param).subscribe((res) => {
      this.albumItems.set(res.records);
    });
  }
}
