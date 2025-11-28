import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServerCredAddComponent } from './server-cred-add.component';

describe('ServerCredAddComponent', () => {
  let component: ServerCredAddComponent;
  let fixture: ComponentFixture<ServerCredAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ServerCredAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ServerCredAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
