import { Component, inject, signal } from '@angular/core';
import { CardComponent } from '../../reusable/card.component/card.component';
import { PageChangeEvent, PaginationComponent } from '../pagination.component/pagination.component';
import { IArtistDetail, IArtistListResponse } from '../../models/interfaces/structures';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { TuneService } from '../../services/tune.service';

@Component({
  selector: 'app-artist-grid.component',
  imports: [CardComponent, PaginationComponent],
  templateUrl: './artist-grid.component.html',
  styleUrl: './artist-grid.component.scss',
})
export class ArtistGridComponent {
  artistGridItems = signal<IArtistDetail[]>([]);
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
      this.getCurrentArtistPage();
    });
  }

  getCurrentArtistPage() {
    this.tuneService.getArtistPage(this.currentPage).subscribe((res: IArtistListResponse) => {
      this.artistGridItems.set(res.records);
      this.totalCount = res.count;
      this.isLoaded.set(true);
    });
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage = event.page;
    this.getCurrentArtistPage();
  }
}
