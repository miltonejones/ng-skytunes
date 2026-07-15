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
import { CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { AlbumIconComponent } from '../album-icon.component/album-icon.component';
import { TimeFormatPipe } from '../../pipes/time-format.pipe';
import {
  PageChangeEvent,
  PaginationComponent,
} from '../../components/pagination.component/pagination.component';
import {
  IPlaylistDetailResponse,
  IPlaylistItem,
  ITrackItem,
} from '../../models/interfaces/structures';
import { PlayerService } from '../../services/player.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { TuneService } from '../../services/tune.service';
import { PlaylistEditCmponent } from '../../components/playlist-edit.cmponent/playlist-edit.cmponent';

@Component({
  selector: 'app-track-list',
  imports: [
    AlbumIconComponent,
    TimeFormatPipe,
    PaginationComponent,
    RouterLink,
    CdkDropList,
    CdkDrag,
    PlaylistEditCmponent,
  ],
  templateUrl: './track-list.component.html',
  styleUrl: './track-list.component.scss',
})
export class TrackListComponent implements OnInit, OnChanges {
  @Input() trackList: ITrackItem[] = [];
  @Input() isLoaded: boolean = false;
  @Input() truncated: boolean = false;
  @Input() showTrackNumbers: boolean = false;
  @Input() showPagination: boolean = true;
  @Input() baseRoute: string = '/library';
  @Input() disableDragDrop: boolean = true;

  @Output() playlistUpdated = new EventEmitter();
  playerService = inject(PlayerService);
  tuneService = inject(TuneService);
  breakpointObserver = inject(BreakpointObserver);
  isTruncated = signal(false);
  relatedTracks: WritableSignal<string[]> = signal([]);
  curatedList: WritableSignal<ITrackItem[]> = signal([]);
  selectedTrack: ITrackItem | null = null;
  trackSelected: boolean = false;
  private route = inject(ActivatedRoute);

  onTrackSelected(track: ITrackItem | null) {
    this.selectedTrack = track;
    this.updateList();
  }

  ngOnInit(): void {
    this.isTruncated.set(this.truncated);
    this.breakpointObserver.observe([Breakpoints.Medium]).subscribe((result) => {
      if (result.matches) {
        this.isTruncated.set(true);
      }
    });
    this.breakpointObserver.observe([Breakpoints.Large]).subscribe((result) => {
      if (result.matches) {
        this.isTruncated.set(false);
      }
    });
    this.tuneService.getAllRelatedStringsFromPlaylists().subscribe((data) => {
      this.relatedTracks.set(data);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.isTruncated.set(this.truncated);
    this.playerService.setCurrentTrackList(this.trackList);
    this.updateList();
  }

  updateList() {
    this.tuneService.getAllRelatedStringsFromPlaylists().subscribe((data) => {
      const curatedList = this.trackList.map((track) => {
        track.favorite = !!data.find((f) => f == track.FileKey);
        return track;
      });
      this.curatedList.set(curatedList);
    });
  }

  @Input() currentPage: number = 1;
  @Input() totalCount: number = 0;
  pageSize: number = 100;

  onPageChange(event: PageChangeEvent): void {
    this.currentPage = event.page;
    this.pageSize = 100;
  }

  playTrack(item: ITrackItem) {
    this.playerService.playTrack(item, this.trackList);
  }

  drop(event: CdkDragDrop<string[]>) {
    const items = this.trackList;
    moveItemInArray(items, event.previousIndex, event.currentIndex);
    console.log({ items });
    const id = this.route.snapshot.paramMap.get('id');
    // alert(id);

    const relatedFileKeys = items.map((track) => track.FileKey);
    console.log({ items });
    // this.updateList(relatedFileKeys);

    this.getCurrentPlaylistPage(id!, relatedFileKeys);
  }

  getCurrentPlaylistPage(id: string, keys: string[]) {
    this.tuneService.getgetPlaylistDetail(id).subscribe((res: IPlaylistDetailResponse) => {
      const playListItem = res.row[0];
      // alert(JSON.stringify(playListItem));
      this.updatePlayList(playListItem, keys);
    });
  }

  updatePlayList(list: IPlaylistItem, relatedKeys: string[]) {
    const updated = {
      ...list,
      related: relatedKeys,
    };
    this.tuneService.savePlaylist(updated).subscribe((data) => {
      // alert(JSON.stringify(data));
      this.playlistUpdated.emit();
      // this.getCurrentPlaylistPage();
    });
  }
}
