import { Component, inject, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { TuneService } from '../../services/tune.service';
import {
  IAlbumDetailResponse,
  IArtistDetail,
  IArtistDetailResponse,
  ICrumbList,
  ITrackItem,
} from '../../models/interfaces/structures';
import { Subscription } from 'rxjs';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TrackListComponent } from '../../reusable/track-list.component/track-list.component';
import { PlayerService } from '../../services/player.service';
import { ArtistBannerComponent } from '../../reusable/artist-banner.component/artist-banner.component';
import { BreadcrumbComponent } from '../../reusable/breadcrumb.component/breadcrumb.component';

@Component({
  selector: 'app-album-detail.component',
  imports: [TrackListComponent, ArtistBannerComponent, BreadcrumbComponent],
  templateUrl: './album-detail.component.html',
  styleUrl: './album-detail.component.scss',
})
export class AlbumDetailComponent implements OnInit, OnDestroy {
  albumId: number = 0;
  albumTrackItems = signal<ITrackItem[]>([]);
  tuneService = inject(TuneService);
  isLoaded = signal(false);
  totalCount: number = 0;
  route = inject(ActivatedRoute);
  playerService = inject(PlayerService);
  title = signal('loading');
  artistId: number = 0;
  artistItem: IArtistDetail | null = null;

  breadcrumbs: ICrumbList = {
    title: 'loading...',
    links: [
      {
        url: '/dash',
        label: 'Home',
      },
      {
        url: '/album',
        label: 'Albums',
      },
    ],
  };

  private routeSub: Subscription = new Subscription();

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  ngOnInit(): void {
    this.routeSub = this.route.params.subscribe((params) => {
      this.albumId = Number(params['id']) || 1;
      this.getCurrentAlbumPage();
    });
  }

  getCurrentArtistPage() {
    this.tuneService.getArtistDetail(this.artistId).subscribe((res: IArtistDetailResponse) => {
      this.isLoaded.set(true);
      this.artistItem = res.row[0];
    });
  }

  getUniqueSortedTracks(records: ITrackItem[]) {
    // 1. Sort the records first by discNumber, then by trackNumber.
    const sortedRecords = records.sort((a, b) => {
      // Primary sort: discNumber
      if (a.discNumber < b.discNumber) return -1;
      if (a.discNumber > b.discNumber) return 1;

      // Secondary sort: trackNumber (if discNumbers are equal)
      if (a.trackNumber < b.trackNumber) return -1;
      if (a.trackNumber > b.trackNumber) return 1;

      // Maintain original order for identical disc/track combinations
      return 0;
    });

    // 2. Filter for unique track numbers per disc.
    const uniqueTracks = [];
    const seenTracks = new Set();

    for (const track of sortedRecords) {
      // Create a unique key for the disc and track combination
      const key = `${track.discNumber}-${track.trackNumber}`;

      if (!seenTracks.has(key)) {
        uniqueTracks.push(track);
        seenTracks.add(key);
      }
    }

    return uniqueTracks;
  }

  getCurrentAlbumPage() {
    this.tuneService.getAlbumDetail(this.albumId).subscribe((res: IAlbumDetailResponse) => {
      this.albumTrackItems.set(this.getUniqueSortedTracks(res.related.records));
      this.totalCount = res.related.count;
      this.title.set(res.row[0].Name);
      this.artistId = Number(res.row[0].artistFk);

      this.breadcrumbs = {
        ...this.breadcrumbs,
        title: this.title(),
      };

      if (!this.artistId) {
        this.isLoaded.set(true);
        return;
      }
      this.getCurrentArtistPage();
    });
  }
}
