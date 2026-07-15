import { Component, inject, signal } from '@angular/core';
import { PageChangeEvent, PaginationComponent } from '../pagination.component/pagination.component';
import { CardComponent } from '../../reusable/card.component/card.component';
import { TuneService } from '../../services/tune.service';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { IGenreDetail, IGenreListResponse } from '../../models/interfaces/structures';

@Component({
  selector: 'app-genre-grid.cmponent',
  imports: [CardComponent, PaginationComponent],
  templateUrl: './genre-grid.cmponent.html',
  styleUrl: './genre-grid.cmponent.scss',
})
export class GenreGridCmponent {
  genreGridItems = signal<IGenreDetail[]>([]);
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
      this.getCurrentGenrePage();
    });
  }

  getCurrentGenrePage() {
    this.tuneService.getGenrePage(this.currentPage).subscribe((res: IGenreListResponse) => {
      res.records.map((record) => {
        record.ID = record.ID.replace('/', '*');
      });
      this.genreGridItems.set(res.records);
      this.totalCount = res.count;
      this.isLoaded.set(true);
    });
  }

  onPageChange(event: PageChangeEvent): void {
    this.currentPage = event.page;
    this.getCurrentGenrePage();
  }
}
