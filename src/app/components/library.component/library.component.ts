import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { IMusicResponse, ITrackItem } from '../../models/interfaces/structures';
import { TuneService } from '../../services/tune.service';
import { ActivatedRoute } from '@angular/router';
import { PlayerService } from '../../services/player.service';
import { AlbumIconComponent } from '../../reusable/album-icon.component/album-icon.component';
import { TimeFormatPipe } from '../../pipes/time-format.pipe';
import { PageChangeEvent, PaginationComponent } from '../pagination.component/pagination.component';
import { Subscription } from 'rxjs';
import { TrackListComponent } from '../../reusable/track-list.component/track-list.component';

@Component({
  selector: 'app-library',
  imports: [TrackListComponent],
  templateUrl: './library.component.html',
  styleUrl: './library.component.scss',
})
export class LibraryComponent implements OnInit, OnDestroy {
  libraryPageItems = signal<ITrackItem[]>([]);
  tuneService = inject(TuneService);
  route = inject(ActivatedRoute);
  playerService = inject(PlayerService);

  currentPage: number = 1;
  pageSize: number = 100;
  totalCount: number = 0;
  isLoaded = signal(false);
  private routeSub: Subscription = new Subscription();

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  ngOnInit(): void {
    this.routeSub = this.route.params.subscribe((params) => {
      this.currentPage = Number(params['page']) || 1;
      this.getCurrentLibraryPage();
    });
  }

  getCurrentLibraryPage() {
    this.tuneService.getLibraryPage(this.currentPage).subscribe((res: IMusicResponse) => {
      this.libraryPageItems.set(res.records);
      this.totalCount = res.count;
      this.isLoaded.set(true);
    });
  }

  playTrack(item: ITrackItem) {
    this.playerService.playTrack(item, this.libraryPageItems());
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage = event.page;
    this.pageSize = 100;
  }
}
