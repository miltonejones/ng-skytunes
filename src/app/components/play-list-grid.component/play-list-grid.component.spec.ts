import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayListGridComponent } from './play-list-grid.component';

describe('PlayListGridComponent', () => {
  let component: PlayListGridComponent;
  let fixture: ComponentFixture<PlayListGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayListGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlayListGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
