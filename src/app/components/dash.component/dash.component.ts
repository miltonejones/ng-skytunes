import { Component, inject, OnInit, signal } from '@angular/core';
import { DashItem } from '../../models/interfaces/structures';
import { TuneService } from '../../services/tune.service';
import { CardComponent } from '../../reusable/card.component/card.component';

@Component({
  selector: 'app-dash',
  imports: [CardComponent],
  templateUrl: './dash.component.html',
  styleUrl: './dash.component.scss',
})
export class DashComponent implements OnInit {
  dashItemAlbums = signal<DashItem[]>([]);
  dashItemArtists = signal<DashItem[]>([]);
  tuneService = inject(TuneService);

  ngOnInit(): void {
    this.getAllDashItems();
  }

  getAllDashItems() {
    this.tuneService.getAllDashItems().subscribe((res: DashItem[]) => {
      const albums = res.filter((f) => f.Type == 'album');
      const artists = res.filter((f) => f.Type == 'artist');

      this.dashItemAlbums.set(this.getRandomItems(albums, 12));
      this.dashItemArtists.set(this.getRandomItems(artists, 12));
    });
  }

  private getRandomItems(items: DashItem[], count: number): DashItem[] {
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }
}
