import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { IPlaylistItem } from '../../models/interfaces/structures';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';
import { HorizCardComponent } from '../horiz-card.component/horiz-card.component';

@Component({
  selector: 'app-play-list-card',
  imports: [HorizCardComponent],
  templateUrl: './play-list-card.component.html',
  styleUrl: './play-list-card.component.scss',
})
export class PlayListCardComponent {
  @Input() playListItem: IPlaylistItem | null = null;
  baseRoute = 'playlist/list';
  private router = inject(Router);

  gotoPage(id: string) {
    this.router.navigate([this.baseRoute, id]);
  }
}
