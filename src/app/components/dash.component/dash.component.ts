import { Component, inject, OnInit, signal } from '@angular/core';
import { DashItem, IPlaylistItem, IPlaylistResponse } from '../../models/interfaces/structures';
import { TuneService } from '../../services/tune.service';
import { CardComponent } from '../../reusable/card.component/card.component';
import { PlayListCardComponent } from '../../reusable/play-list-card.component/play-list-card.component';
import { map } from 'rxjs';

@Component({
  selector: 'app-dash',
  imports: [CardComponent, PlayListCardComponent],
  templateUrl: './dash.component.html',
  styleUrl: './dash.component.scss',
})
export class DashComponent implements OnInit {
  dashItemAlbums = signal<DashItem[]>([]);
  dashItemArtists = signal<DashItem[]>([]);
  dashItemPlaylists = signal<IPlaylistItem[]>([]);
  tuneService = inject(TuneService);

  ngOnInit(): void {
    this.getAllDashItems();
  }

  getPlaylistItems() {
    this.tuneService
      .getPlaylists()
      .pipe(
        // Map the IPlaylistResponse to an array of IPlaylistItem
        map((res: IPlaylistResponse) => res.records),
        // Map the array of IPlaylistItem to shuffle and format listKeys
        map((items: IPlaylistItem[]) => {
          const shuffled = [...items].sort(() => Math.random() - 0.5);

          shuffled.map(
            (record) =>
              (record.listKey = record.listKey || record.Title.replace(/\s/g, '').toLowerCase())
          );

          return shuffled.slice(0, 10);
        })
      )
      .subscribe((shuffledItems: IPlaylistItem[]) => {
        // The value received in subscribe is the final, processed array of 8 items
        this.dashItemPlaylists.set(shuffledItems);
      });
  }

  getAllDashItems() {
    this.tuneService.getAllDashItems().subscribe((res: DashItem[]) => {
      const albums = res.filter((f) => f.Type == 'album');
      const artists = res.filter((f) => f.Type == 'artist');

      this.dashItemAlbums.set(this.getRandomItems(albums, 12));
      this.dashItemArtists.set(this.getRandomItems(artists, 12));

      this.getPlaylistItems();
    });
  }

  private getRandomItems(items: DashItem[], count: number): DashItem[] {
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }
}
