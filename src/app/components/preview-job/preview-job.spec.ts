import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewJob } from './preview-job';

describe('PreviewJob', () => {
  let component: PreviewJob;
  let fixture: ComponentFixture<PreviewJob>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviewJob]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreviewJob);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
