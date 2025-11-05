import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CountdownControls } from './countdown-controls';

describe('CountdownControls', () => {
  let component: CountdownControls;
  let fixture: ComponentFixture<CountdownControls>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountdownControls]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CountdownControls);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
