import { Component, inject, signal, WritableSignal } from '@angular/core';
import {
  IArtistDetail,
  IArtistDetailResponse,
  ICrumbList,
  IGenreListResponse,
  IGenreResponse,
  ITrackItem,
} from '../../models/interfaces/structures';
import { TuneService } from '../../services/tune.service';
import { ActivatedRoute } from '@angular/router';
import { PlayerService } from '../../services/player.service';
import { Subscription } from 'rxjs';
import { TrackListComponent } from '../../reusable/track-list.component/track-list.component';
import { ArtistBannerComponent } from '../../reusable/artist-banner.component/artist-banner.component';
import { BreadcrumbComponent } from '../../reusable/breadcrumb.component/breadcrumb.component';

@Component({
  selector: 'app-genre-detail.cmponent',
  imports: [TrackListComponent, ArtistBannerComponent, BreadcrumbComponent],
  templateUrl: './genre-detail.cmponent.html',
  styleUrl: './genre-detail.cmponent.scss',
})
export class GenreDetailCmponent {
  genreId: string = '';
  artistId: number = 0;
  genreTrackItems = signal<ITrackItem[]>([]);
  artistItem: WritableSignal<IArtistDetail | null> = signal(null);
  currentPage: number = 0;
  tuneService = inject(TuneService);
  isLoaded = signal(false);
  totalCount: number = 0;
  route = inject(ActivatedRoute);
  playerService = inject(PlayerService);
  title: string = 'loading';

  private routeSub: Subscription = new Subscription();

  breadcrumbs: ICrumbList = {
    title: 'loading...',
    links: [
      {
        url: '/dash',
        label: 'Home',
      },
      {
        url: '/genre',
        label: 'Genres',
      },
    ],
  };

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  ngOnInit(): void {
    this.routeSub = this.route.params.subscribe((params) => {
      this.genreId = params['id'];
      this.currentPage = Number(params['page']) || 1;
      this.artistItem.set(null);
      this.isLoaded.set(false);
      this.getCurrentGenrePage();
    });
  }

  getCurrentArtistPage() {
    this.tuneService.getArtistDetail(this.artistId!).subscribe((res: IArtistDetailResponse) => {
      this.isLoaded.set(true);
      this.artistItem.set(res.row[0]);
    });
  }

  getCurrentGenrePage() {
    this.tuneService
      .getGenreDetail(this.genreId, this.currentPage)
      .subscribe((res: IGenreResponse) => {
        this.genreTrackItems.set(res.related.records);
        this.totalCount = res.related.count;
        this.isLoaded.set(true);
        this.title = res.row[0].Genre;

        this.breadcrumbs = {
          ...this.breadcrumbs,
          title: this.title,
        };

        const artistRecord = res.related.records.find((rec) => !!rec.artistFk);
        if (!artistRecord) {
          this.isLoaded.set(true);
          return;
        }
        this.artistId = Number(artistRecord.artistFk);
        this.getCurrentArtistPage();
      });
  }
}
