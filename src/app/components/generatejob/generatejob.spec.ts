import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Generatejob } from './generatejob';

describe('Generatejob', () => {
  let component: Generatejob;
  let fixture: ComponentFixture<Generatejob>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Generatejob]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Generatejob);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
