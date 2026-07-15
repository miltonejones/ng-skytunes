import { Component, inject, signal } from '@angular/core';
import { CardComponent } from '../../reusable/card.component/card.component';
import { PageChangeEvent, PaginationComponent } from '../pagination.component/pagination.component';
import {
  IArtistDetail,
  IArtistListResponse,
  ICrumbList,
  ISortDetail,
} from '../../models/interfaces/structures';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { TuneService } from '../../services/tune.service';
import { BreadcrumbComponent } from '../../reusable/breadcrumb.component/breadcrumb.component';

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
  sortField = 'Name';

  breadcrumbs: ICrumbList = {
    title: 'Artists',
    links: [
      {
        url: '/dash',
        label: 'Home',
      },
    ],
  };

  sortTypes: ISortDetail[] = [
    {
      field: 'Name',
      label: 'Artist Name',
    },
    {
      field: 'TrackCount',
      label: 'Track Count',
    },
  ];

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  ngOnInit(): void {
    this.routeSub = this.route.params.subscribe((params) => {
      this.currentPage = Number(params['page']) || 1;
      this.sortField = params['sort'] || 'Name';
      this.getCurrentArtistPage();
    });
  }
  onSortSelected(field: string): void {
    if (this.sortField !== field) {
      this.sortField = field;
      this.currentPage = 1; // Reset to the first page when sort changes
      this.getCurrentArtistPage();
    }
  }

  getCurrentArtistPage() {
    this.tuneService
      .getArtistPage(this.currentPage, this.sortField)
      .subscribe((res: IArtistListResponse) => {
        this.artistGridItems.set(res.records.filter((f) => f.TrackCount > 0));
        this.totalCount = res.count;
        this.isLoaded.set(true);
      });
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage = event.page;
    this.getCurrentArtistPage();
  }
}
