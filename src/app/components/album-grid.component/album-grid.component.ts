import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { IAlbumDetail, IAlbumListResponse } from '../../models/interfaces/structures';
import { TuneService } from '../../services/tune.service';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { CardComponent } from '../../reusable/card.component/card.component';
import { PageChangeEvent, PaginationComponent } from '../pagination.component/pagination.component';

@Component({
  selector: 'app-album-grid.component',
  imports: [CardComponent, PaginationComponent],
  templateUrl: './album-grid.component.html',
  styleUrl: './album-grid.component.scss',
})
export class AlbumGridComponent implements OnInit, OnDestroy {
  albumGridItems = signal<IAlbumDetail[]>([]);
  tuneService = inject(TuneService);
  route = inject(ActivatedRoute);
  currentPage: number = 1;
  totalCount: number = 0;
  pageSize: number = 100;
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
      this.getCurrentAlbumPage();
    });
  }

  getCurrentAlbumPage() {
    this.tuneService.getAlbumPage(this.currentPage).subscribe((res: IAlbumListResponse) => {
      this.albumGridItems.set(res.records.filter((f) => f.TrackCount > 0));
      this.totalCount = res.count;
      this.isLoaded.set(true);
    });
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage = event.page;
    this.getCurrentAlbumPage();
  }
}
