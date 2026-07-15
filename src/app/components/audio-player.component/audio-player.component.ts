import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
  OnInit,
  signal,
  effect,
  OnChanges,
  SimpleChanges,
  inject,
  WritableSignal,
} from '@angular/core';
import { ITrackItem } from '../../models/interfaces/structures';
import { ImageComponent } from '../../reusable/image.component/image.component';
import { PlayerService } from '../../services/player.service';
import { DrawerComponent } from '../../reusable/drawer.component/drawer.component';
import { Announcer } from '../../services/announcer';
import { speakText } from '../../../speak';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-audio-player',
  standalone: true,
  imports: [ImageComponent, DrawerComponent, CommonModule],
  templateUrl: './audio-player.component.html',
  styleUrl: './audio-player.component.scss',
})
export class AudioPlayerComponent implements OnInit, OnDestroy, OnChanges {
  @Input() audioUrl: string | null = null;
  @Output() trackEnded = new EventEmitter<void>();
  @Output() trackStopped = new EventEmitter<void>();
  @Output() nextClicked = new EventEmitter<void>();
  @Output() backClicked = new EventEmitter<void>();
  @Input() currentTrack: ITrackItem | null = null;

  private audio: HTMLAudioElement | null = null;

  isPlaying = signal<boolean>(false);
  currentTime = signal<number>(0);
  duration = signal<number>(0);
  progress = signal<number>(0);

  drawerOpen = signal(false);
  playerService = inject(PlayerService);
  announcer = inject(Announcer);
  trackList: WritableSignal<ITrackItem[]> = signal([]);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['audioUrl'] && !changes['audioUrl'].firstChange) {
      const newUrl = changes['audioUrl'].currentValue;
      if (newUrl && this.audio) {
        this.loadAudio(newUrl);
      }
    }
    this.trackList.set(this.playerService.playingTrackList());
  }

  ngOnInit(): void {
    this.audio = new Audio();
    this.setupEventListeners();

    if (this.audioUrl) {
      this.loadAudio(this.audioUrl);
    }
  }

  ngOnDestroy(): void {
    this.cleanup();
  }

  onDrawerToggle() {
    this.drawerOpen.set(!this.drawerOpen());
  }

  private setupEventListeners(): void {
    if (!this.audio) return;

    this.audio.addEventListener('loadedmetadata', () => {
      this.duration.set(this.audio?.duration || 0);
    });

    this.audio.addEventListener('timeupdate', () => {
      const current = this.audio?.currentTime || 0;
      const total = this.audio?.duration || 0;

      this.currentTime.set(current);
      this.progress.set(total > 0 ? (current / total) * 100 : 0);
    });

    this.audio.addEventListener('play', () => {
      this.isPlaying.set(true);
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying.set(false);
    });

    this.audio.addEventListener('ended', () => {
      this.isPlaying.set(false);
      this.currentTime.set(0);
      this.progress.set(0);
      this.trackEnded.emit();
    });
  }

  turnUp(volume: number) {
    if (!this.audio) return;
    this.audio.volume = volume;
  }

  private loadAudio(url: string): void {
    if (!this.audio) return;
    const audio = this.audio;

    const test = this.announcer
      .getAnnouncement(this.currentTrack?.Title, this.currentTrack?.artistName)
      .subscribe((data) => {
        if (data?.messageContent) {
          speakText(data.messageContent),
            {
              onSpeechStart: () => this.turnUp(0.3),
              onSpeechEnd: () => this.turnUp(1),
            };
        }
      });
    this.audio.src = url;
    this.audio.load();
    this.play();
  }

  playTrack(item: ITrackItem) {
    this.playerService.playTrack(item, this.playerService.playingTrackList());
    this.onDrawerToggle();
  }

  onPlayerStop(): void {
    this.trackStopped.emit();
  }

  play(): void {
    this.audio?.play();
  }

  pause(): void {
    this.audio?.pause();
  }

  togglePlayPause(): void {
    if (this.isPlaying()) {
      this.pause();
    } else {
      this.play();
    }
  }

  playNext() {
    this.nextClicked.emit();
  }

  playPrevious() {
    this.backClicked.emit();
  }

  seek(event: Event): void {
    const input = event.target as HTMLInputElement;
    const seekTime = (parseFloat(input.value) / 100) * this.duration();
    if (this.audio) {
      this.audio.currentTime = seekTime;
    }
  }

  formatTime(seconds: number): string {
    if (!seconds || seconds < 0) return '0:00';

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  private cleanup(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
  }
}
