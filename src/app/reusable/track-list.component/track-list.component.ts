import { Component, inject, Input } from '@angular/core';
import { AlbumIconComponent } from '../album-icon.component/album-icon.component';
import { TimeFormatPipe } from '../../pipes/time-format.pipe';
import {
  PageChangeEvent,
  PaginationComponent,
} from '../../components/pagination.component/pagination.component';
import { ITrackItem } from '../../models/interfaces/structures';
import { PlayerService } from '../../services/player.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-track-list',
  imports: [AlbumIconComponent, TimeFormatPipe, PaginationComponent, RouterLink],
  templateUrl: './track-list.component.html',
  styleUrl: './track-list.component.scss',
})
export class TrackListComponent {
  @Input() trackList: ITrackItem[] = [];
  @Input() isLoaded: boolean = false;
  playerService = inject(PlayerService);

  @Input() currentPage: number = 1;
  pageSize: number = 100;
  @Input() totalCount: number = 0;

  onPageChange(event: PageChangeEvent): void {
    this.currentPage = event.page;
    this.pageSize = 100;
  }

  playTrack(item: ITrackItem) {
    this.playerService.playTrack(item, this.trackList);
  }
}
