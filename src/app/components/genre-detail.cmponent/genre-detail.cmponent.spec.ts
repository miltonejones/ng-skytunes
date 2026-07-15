import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenreDetailCmponent } from './genre-detail.cmponent';

describe('GenreDetailCmponent', () => {
  let component: GenreDetailCmponent;
  let fixture: ComponentFixture<GenreDetailCmponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenreDetailCmponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenreDetailCmponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
