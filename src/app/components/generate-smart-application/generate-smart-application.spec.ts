import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateSmartApplicationComponent } from './generate-smart-application';

describe('GenerateSmartApplicationComponent', () => {
  let component: GenerateSmartApplicationComponent;
  let fixture: ComponentFixture<GenerateSmartApplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenerateSmartApplicationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenerateSmartApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
