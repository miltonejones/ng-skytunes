import { Injectable, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BehaviorSubject, filter, interval, map, Observable } from 'rxjs';

// Define the equalizer bands (frequency and type)
export interface EqualizerBand {
  type: BiquadFilterType;
  frequency: number;
  label: string;
  gainNode?: BiquadFilterNode;
}

@Injectable({
  providedIn: 'root',
})
export class AudioAnalysisService {
  private audioCtx: AudioContext;
  private analyserNode: AnalyserNode;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private eqBands: EqualizerBand[] = [
    { type: 'lowshelf', frequency: 100, label: 'Bass (100 Hz)' },
    { type: 'peaking', frequency: 1000, label: 'Mid (1 kHz)' },
    { type: 'highshelf', frequency: 10000, label: 'Treble (10 kHz)' },
  ];

  private frequencyDataSubject = new BehaviorSubject<Uint8Array | null>(null);
  public frequencyData: Signal<Uint8Array | null>; // The target type (without 'undefined')

  constructor() {
    // 1. Initialize AudioContext and AnalyserNode
    this.audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.analyserNode = this.audioCtx.createAnalyser();
    this.analyserNode.fftSize = 256;

    // FIX: Provide an explicit initialValue to guarantee the signal's type
    this.frequencyData = toSignal(
      this.frequencyDataSubject.asObservable(),
      { initialValue: null } // <--- ADD THIS OPTION
    );

    // Start the analysis loop
    this.startAnalysisLoop();
  }

  /**
   * Connects the HTML <audio> element to the Web Audio API graph.
   * This is called once when the audio element is ready.
   */
  public connectSource(audioElement: HTMLAudioElement): void {
    if (this.sourceNode) {
      // Clean up previous connection if it exists
      this.sourceNode.disconnect();
    }

    // 2. Create the source node from the <audio> element
    this.sourceNode = this.audioCtx.createMediaElementSource(audioElement);

    // 3. Build the graph: Source -> EQ Filters -> Analyser -> Destination
    let previousNode: AudioNode = this.sourceNode;

    // A. Connect the Source to the first EQ Filter
    this.eqBands.forEach((band) => {
      const filter = this.audioCtx.createBiquadFilter();
      filter.type = band.type;
      filter.frequency.value = band.frequency;
      filter.gain.value = 0; // Start with 0 gain (flat)

      // Store the node on the band object for later gain control
      band.gainNode = filter;

      previousNode.connect(filter);
      previousNode = filter;
    });

    // B. Connect the last EQ Filter to the Analyser
    previousNode.connect(this.analyserNode);

    // C. Connect the Analyser to the user's speakers
    this.analyserNode.connect(this.audioCtx.destination);
  }

  /**
   * Provides the list of equalizer bands for the component to use.
   */
  public getEqualizerBands(): EqualizerBand[] {
    return this.eqBands;
  }

  /**
   * Updates the gain (boost/cut) for a specific EQ frequency band.
   */
  public updateBandGain(bandLabel: string, gainValue: number): void {
    const band = this.eqBands.find((b) => b.label === bandLabel);
    if (band?.gainNode) {
      // Clamp the gain between -15dB and +15dB (a common range)
      band.gainNode.gain.setValueAtTime(
        Math.max(-15, Math.min(15, gainValue)),
        this.audioCtx.currentTime
      );
    }
  }

  /**
   * Continuously pulls audio data from the AnalyserNode and updates the signal.
   */
  private startAnalysisLoop(): void {
    const bufferLength = this.analyserNode.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    // Use requestAnimationFrame for smooth, browser-optimized updates
    const loop = () => {
      // 4. Get the real-time frequency data
      this.analyserNode.getByteFrequencyData(dataArray);

      // Emit a copy of the data
      this.frequencyDataSubject.next(new Uint8Array(dataArray));

      requestAnimationFrame(loop);
    };

    loop();
  }
}
