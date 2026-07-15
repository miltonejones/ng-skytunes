import { Component, inject, signal, WritableSignal } from '@angular/core';
import { CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import {
  IArtistDetail,
  IArtistDetailResponse,
  ICrumbList,
  IPlaylistDetailResponse,
  IPlaylistItem,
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
  selector: 'app-play-list-detail.component',
  imports: [TrackListComponent, ArtistBannerComponent, BreadcrumbComponent],
  templateUrl: './play-list-detail.component.html',
  styleUrl: './play-list-detail.component.scss',
})
export class PlayListDetailComponent {
  playlistId: string = '';
  playlistTrackItems = signal<ITrackItem[]>([]);
  playListItem: IPlaylistItem | null = null;
  // artistItem: IArtistDetail | null = null;

  tuneService = inject(TuneService);
  isLoaded = signal(false);
  totalCount: number = 0;
  route = inject(ActivatedRoute);
  playerService = inject(PlayerService);
  title: string = 'loading';

  artistId: number | undefined = 0;
  artistItem: WritableSignal<IArtistDetail | null> = signal(null);

  private routeSub: Subscription = new Subscription();

  breadcrumbs: ICrumbList = {
    title: 'loading...',
    links: [
      {
        url: '/dash',
        label: 'Home',
      },
      {
        url: '/playlist',
        label: 'Playlists',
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
      this.playlistId = params['id'] || 'chill';
      this.getCurrentPlaylistPage();
    });
  }

  getCurrentArtistPage() {
    this.tuneService.getArtistDetail(this.artistId!).subscribe((res: IArtistDetailResponse) => {
      this.isLoaded.set(true);
      this.artistItem.set(res.row[0]);
    });
  }

  getCurrentPlaylistPage() {
    this.isLoaded.set(false);
    this.tuneService
      .getgetPlaylistDetail(this.playlistId)
      .subscribe((res: IPlaylistDetailResponse) => {
        this.playlistTrackItems.set(res.related.records);
        this.playListItem = res.row[0];
        this.totalCount = res.related.count;
        this.title = res.row[0].Title;

        this.breadcrumbs = {
          ...this.breadcrumbs,
          title: this.title,
        };

        const artistRecord = res.related.records.find((f) => !!f.artistFk);
        if (!artistRecord) return this.isLoaded.set(true);
        this.artistId = artistRecord.artistFk;
        this.getCurrentArtistPage();
      });
  }
}
