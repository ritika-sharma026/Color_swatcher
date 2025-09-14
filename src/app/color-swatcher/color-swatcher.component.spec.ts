import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColorSwatcherComponent } from './color-swatcher.component';

describe('ColorSwatcherComponent', () => {
  let component: ColorSwatcherComponent;
  let fixture: ComponentFixture<ColorSwatcherComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColorSwatcherComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColorSwatcherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
