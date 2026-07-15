import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnInit,
  Output,
  signal,
  SimpleChanges,
  WritableSignal,
} from '@angular/core';
import { DrawerComponent } from '../../reusable/drawer.component/drawer.component';
import { TuneService } from '../../services/tune.service';
import { IPlaylistItem, ITrackItem } from '../../models/interfaces/structures';

@Component({
  selector: 'app-playlist-edit',
  imports: [DrawerComponent],
  templateUrl: './playlist-edit.cmponent.html',
  styleUrl: './playlist-edit.cmponent.scss',
})
export class PlaylistEditCmponent implements OnInit, OnChanges {
  @Input() selectedTrack: ITrackItem | null = null;
  @Output() closeDrawer = new EventEmitter();
  playlistList: WritableSignal<IPlaylistItem[]> = signal([]);
  tuneService = inject(TuneService);

  ngOnChanges(changes: SimpleChanges): void {}

  ngOnInit(): void {
    this.loadLists();
  }

  onCloseDrawer() {
    this.closeDrawer.emit();
  }

  included(list: IPlaylistItem) {
    if (!this.selectedTrack) return false;
    return list.related.indexOf(this.selectedTrack?.FileKey) > -1;
  }

  updateList(item: IPlaylistItem) {
    const { related } = item;
    const track = this.selectedTrack;
    const fileKey = track?.FileKey || '';
    const updated = {
      ...item,
      related:
        related.indexOf(fileKey) > -1
          ? related.filter((f) => f !== fileKey)
          : related.concat(fileKey),
    };
    this.tuneService.savePlaylist(updated).subscribe((data) => {
      alert(JSON.stringify(data));
      this.loadLists();
      this.onCloseDrawer();
    });
  }

  loadLists() {
    this.tuneService.getPlaylists().subscribe((data) => {
      this.playlistList.set(data.records);
    });
  }
}
