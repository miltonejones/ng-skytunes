import { CommonModule } from '@angular/common';
import { Component, inject, signal, WritableSignal } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormsModule,
  FormBuilder,
  Validators,
} from '@angular/forms';
import { PlayerService } from '../../services/player.service';
import { subscribeOn, Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { ITrackItem, ItunesItem, ItunesResponse } from '../../models/interfaces/structures';
import { TuneService } from '../../services/tune.service';
import { HorizCardComponent } from '../../reusable/horiz-card.component/horiz-card.component';
@Component({
  selector: 'app-track-edit.component',
  imports: [ReactiveFormsModule, CommonModule, FormsModule, HorizCardComponent],
  templateUrl: './track-edit.component.html',
  styleUrl: './track-edit.component.scss',
})
export class TrackEditComponent {
  trackEditForm!: FormGroup;
  playerService = inject(PlayerService);
  tuneService = inject(TuneService);
  private routeSub: Subscription = new Subscription();
  route = inject(ActivatedRoute);
  trackId: number = 0;
  trackItem: ITrackItem | undefined = undefined;
  iTunesResults: WritableSignal<ItunesItem[]> = signal([]);

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  ngOnInit(): void {}

  createKey(name: string) {
    return name.replace(/[\s&-]/g, '').toLowerCase();
  }

  onAppleClick(track: ItunesItem) {
    let trackItem = this.iTunesConvert(track);
    // console.log('Payload being sent:', this.trackItem);

    // this.tuneService.updateTable(this.stripTrack(this.trackItem)).subscribe((f) => {
    //   alert(JSON.stringify(f));
    //   history.back();
    // });
    this.getAlbum(track, trackItem);
  }

  getAlbum(itunes: ItunesItem, track: any) {
    const albumImage = itunes.artworkUrl100;
    const albumName = itunes.collectionName;
    this.tuneService.getAlbumorArtistId('album', albumName, albumImage).subscribe((data) => {
      track = {
        ...track,
        albumFk: data,
      };
      this.getArtist(itunes, track);
    });
  }

  getArtist(itunes: ItunesItem, track: any) {
    const albumImage = itunes.artworkUrl100;
    const artistName = itunes.artistName;
    this.tuneService.getAlbumorArtistId('artist', artistName, albumImage).subscribe((data) => {
      track = {
        ...track,
        artistFk: data,
      };
      this.sendToAPI(track);
    });
  }

  sendToAPI(track: any) {
    this.tuneService.updateTable(this.stripTrack(track)).subscribe((f) => {
      alert(JSON.stringify(f));
      history.back();
    });
  }

  stripTrack(track: any): any {
    const { Genre, Title, albumFk, artistFk, discNumber, trackNumber, ID, albumImage, trackTime } =
      track;
    return {
      Genre,
      Title,
      albumFk,
      artistFk,
      discNumber,
      trackNumber,
      ID,
      trackTime,
      albumImage,
    };
  }

  iTunesConvert(itunes: ItunesItem): any {
    const track = {
      ...this.trackItem,
      Title: itunes.trackName,
      trackId: itunes.trackId,
      ID: this.trackId,
      albumName: itunes.collectionName,
      // FileKey: itunes.previewUrl,
      // Key: itunes.previewUrl,
      albumImage: itunes.artworkUrl100,
      Genre: itunes.primaryGenreName,
      genreKey: this.createKey(itunes.primaryGenreName),
      discNumber: itunes.discNumber,
      trackTime: itunes.trackTimeMillis,
      trackNumber: itunes.trackNumber,
      // artist: itunes.artistName,
      // albumArtistName: itunes.artistName,
      artistName: itunes.artistName,

      // Size: 0,
      // albumFk: 0,
      // albumArtistFk: 0,
      // artistFk: 0,
      // FileSize: 0,
      explicit: false,
    };

    return track;
  }

  constructor(private fb: FormBuilder) {
    this.routeSub = this.route.params.subscribe((params) => {
      this.trackId = Number(params['id']) || 1;
      this.trackItem = this.playerService.findTrack(this.trackId);
      this.initializeForm();
    });
  }

  appleLookup() {
    this.tuneService
      .getAppleLookup(this.trackEditForm.value['Title'])
      .subscribe((data: ItunesResponse) => {
        this.iTunesResults.set(data.results);
      });
  }

  initializeForm() {
    this.trackEditForm = this.fb.group({
      Title: [this.trackItem?.Title, Validators.required],
      discNumber: [this.trackItem?.discNumber],
      trackNumber: [this.trackItem?.trackNumber],
      artistName: [this.trackItem?.artistName],
      albumName: [this.trackItem?.albumName],
      Genre: [this.trackItem?.Genre],
    });
  }
}
