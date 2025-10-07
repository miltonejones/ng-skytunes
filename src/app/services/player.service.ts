import { Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { ITrackItem } from '../models/interfaces/structures';

@Injectable({
  providedIn: 'root',
})
export class PlayerService {
  currentTrackUrl = signal<string | null>(null);
  currentTrack = signal<ITrackItem | null>(null);
  currentTrackList = signal<ITrackItem[]>([]);

  playerURL(FileKey: string) {
    const audioURL = `${environment.CLOUD_FRONT_URL}${FileKey}`
      .replace('#', '%23')
      .replace(/\+/g, '%2B');
    return audioURL;
  }

  nextTrack() {
    const id = this.currentTrack()?.ID ?? 0;
    const trackIds = this.currentTrackList().map((f) => f.ID);

    const index = trackIds.indexOf(id);

    const nextIndex = index + 1;
    const nextTrackItem = this.currentTrackList()[nextIndex];
    if (!nextTrackItem) return;

    this.playTrack(nextTrackItem, this.currentTrackList());
  }

  playTrack(track: ITrackItem, tracks: ITrackItem[]) {
    this.currentTrackUrl.set(this.playerURL(track.FileKey));
    this.currentTrackList.set(tracks);
    this.currentTrack.set(track);
  }
}
