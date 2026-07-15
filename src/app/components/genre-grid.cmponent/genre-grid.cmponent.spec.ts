import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenreGridCmponent } from './genre-grid.cmponent';

describe('GenreGridCmponent', () => {
  let component: GenreGridCmponent;
  let fixture: ComponentFixture<GenreGridCmponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenreGridCmponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenreGridCmponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
