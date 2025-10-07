import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DashItem } from './models/interfaces/structures';
import { TuneService } from './services/tune.service';
import { DashComponent } from './components/dash.component/dash.component';
import { PlayerService } from './services/player.service';
import { AudioPlayerComponent } from './components/audio-player.component/audio-player.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, AudioPlayerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly title = signal('Skytunes');
  dashItemList = signal<DashItem[]>([]);
  dashItemAlbums = signal<DashItem[]>([]);
  dashItemArtists = signal<DashItem[]>([]);

  playerService = inject(PlayerService);

  dashItemJSON = signal('Loading');

  tuneService = inject(TuneService);

  ngOnInit(): void {
    this.getAllDashItems();
  }

  onTrackEnded() {
    this.playerService.nextTrack();
  }

  getAllDashItems() {
    this.tuneService.getAllDashItems().subscribe((res: DashItem[]) => {
      const albums = res.filter((f) => f.Type == 'album').slice(0, 20);
      const artists = res.filter((f) => f.Type == 'artist').slice(0, 20);
      this.dashItemList.set(res);
      this.dashItemAlbums.set(albums);
      this.dashItemArtists.set(artists);
      this.dashItemJSON.set(JSON.stringify(res));
    });
  }
}
