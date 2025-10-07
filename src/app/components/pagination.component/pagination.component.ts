import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { Router } from '@angular/router';

export interface PageChangeEvent {
  page: number;
  pageSize: number;
}

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
})
export class PaginationComponent {
  private router = inject(Router);
  @Input() count: number = 0;
  @Input() pageSize: number = 10;
  @Input() page: number = 1;
  @Input() maxPages: number = 5; // Maximum page buttons to show
  @Input() baseRoute: string = '/library'; //

  @Output() pageChange = new EventEmitter<PageChangeEvent>();

  get totalPages(): number {
    return Math.ceil(this.count / this.pageSize);
  }

  get pages(): number[] {
    const pages: number[] = [];
    const halfRange = Math.floor(this.maxPages / 2);

    let startPage = Math.max(1, this.page - halfRange);
    let endPage = Math.min(this.totalPages, startPage + this.maxPages - 1);

    // Adjust start page if we're near the end
    if (endPage - startPage + 1 < this.maxPages) {
      startPage = Math.max(1, endPage - this.maxPages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  }

  get showPagination(): boolean {
    return this.count > this.pageSize;
  }

  get startItem(): number {
    return (this.page - 1) * this.pageSize + 1;
  }

  get endItem(): number {
    return Math.min(this.page * this.pageSize, this.count);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages && page !== this.page) {
      this.router.navigate([this.baseRoute, page]);
    }
  }

  previousPage(): void {
    this.goToPage(this.page - 1);
  }

  nextPage(): void {
    this.goToPage(this.page + 1);
  }

  isFirstPage(): boolean {
    return this.page === 1;
  }

  isLastPage(): boolean {
    return this.page === this.totalPages;
  }
}
