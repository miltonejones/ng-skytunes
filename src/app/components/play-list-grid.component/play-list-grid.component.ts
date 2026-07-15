import { Component, inject, OnInit, signal } from '@angular/core';
import { TuneService } from '../../services/tune.service';
import { IPlaylistItem, IPlaylistResponse } from '../../models/interfaces/structures';
import { CardComponent } from '../../reusable/card.component/card.component';
import { map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-play-list-grid.component',
  imports: [CardComponent, AsyncPipe],
  templateUrl: './play-list-grid.component.html',
  styleUrl: './play-list-grid.component.scss',
})
export class PlayListGridComponent implements OnInit {
  tuneService = inject(TuneService);
  playlistGridItems = signal<IPlaylistItem[]>([]);
  playlistGrid$: Observable<IPlaylistItem[]> = new Observable<IPlaylistItem[]>();

  ngOnInit(): void {
    this.getCurrentPlaylistPage();
  }

  getCurrentPlaylistPage() {
    this.playlistGrid$ = this.tuneService.getPlaylists().pipe(
      map((res: IPlaylistResponse) => res.records),
      map((items: IPlaylistItem[]): IPlaylistItem[] => {
        const shuffled = [...items].sort((a, b) => (a.Title > b.Title ? 1 : -1));

        shuffled.map(
          (record) =>
            (record.listKey = record.listKey || record.Title.replace(/\s/g, '').toLowerCase())
        );

        return shuffled;
      })
    );
  }
}
