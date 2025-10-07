import { Component, inject, Input, OnDestroy, OnInit, signal } from '@angular/core';
import { TuneService } from '../../services/tune.service';
import { IAlbumDetailResponse, ITrackItem } from '../../models/interfaces/structures';
import { Subscription } from 'rxjs';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TrackListComponent } from '../../reusable/track-list.component/track-list.component';
import { PlayerService } from '../../services/player.service';

@Component({
  selector: 'app-album-detail.component',
  imports: [TrackListComponent, RouterLink],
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
  title: string = 'loading';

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

  getCurrentAlbumPage() {
    this.tuneService.getAlbumDetail(this.albumId).subscribe((res: IAlbumDetailResponse) => {
      this.albumTrackItems.set(res.related.records);
      this.totalCount = res.related.count;
      this.isLoaded.set(true);
      this.title = res.row[0].Name;
    });
  }
}
