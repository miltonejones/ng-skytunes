import { Component, inject, signal } from '@angular/core';
import { TrackListComponent } from '../../reusable/track-list.component/track-list.component';
import { IArtistDetailResponse, ITrackItem } from '../../models/interfaces/structures';
import { TuneService } from '../../services/tune.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PlayerService } from '../../services/player.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-artist-detail.component',
  imports: [TrackListComponent, RouterLink],
  templateUrl: './artist-detail.component.html',
  styleUrl: './artist-detail.component.scss',
})
export class ArtistDetailComponent {
  artistId: number = 0;
  artistTrackItems = signal<ITrackItem[]>([]);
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
      this.artistId = Number(params['id']) || 1;
      this.getCurrentArtistPage();
    });
  }

  getCurrentArtistPage() {
    this.tuneService.getArtistDetail(this.artistId).subscribe((res: IArtistDetailResponse) => {
      this.artistTrackItems.set(res.related.records);
      this.totalCount = res.related.count;
      this.isLoaded.set(true);
      this.title = res.row[0].Name;
    });
  }
}
