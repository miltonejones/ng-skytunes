import { Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { ITrackItem } from '../models/interfaces/structures';

@Injectable({
  providedIn: 'root',
})
export class PlayerService {
  currentTrackUrl = signal<string | null>(null);
  currentTrack = signal<ITrackItem | null>(null);
  playingTrackList = signal<ITrackItem[]>([]);
  currentTrackList = signal<ITrackItem[]>([]);

  playerURL(FileKey: string) {
    const audioURL = `${environment.CLOUD_FRONT_URL}${FileKey}`
      .replace('#', '%23')
      .replace(/\+/g, '%2B');
    return audioURL;
  }

  findTrack(id: number) {
    return this.currentTrackList().find((f) => f.ID == id);
  }

  setCurrentTrackList(tracks: ITrackItem[]) {
    this.currentTrackList.set(tracks);
  }

  setTrack(trackIndex: number) {
    const id = this.currentTrack()?.ID ?? 0;
    const trackIds = this.playingTrackList().map((f) => f.ID);

    const index = trackIds.indexOf(id);

    const nextIndex = index + trackIndex;
    const nextTrackItem = this.playingTrackList()[nextIndex];
    if (!nextTrackItem) return;

    this.playTrack(nextTrackItem, this.playingTrackList());
  }

  nextTrack() {
    this.setTrack(1);
  }

  previousTrack() {
    this.setTrack(-1);
  }

  clearTrack() {
    this.currentTrackUrl.set(null);
    this.playingTrackList.set([]);
    this.currentTrack.set(null);
  }

  playTrack(track: ITrackItem, tracks: ITrackItem[]) {
    this.currentTrackUrl.set(this.playerURL(track.FileKey!));
    this.playingTrackList.set(tracks);
    this.currentTrack.set(track);
  }
}
