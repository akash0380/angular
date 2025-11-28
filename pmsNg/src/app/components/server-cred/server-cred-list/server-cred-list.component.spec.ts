import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServerCredListComponent } from './server-cred-list.component';

describe('ServerCredListComponent', () => {
  let component: ServerCredListComponent;
  let fixture: ComponentFixture<ServerCredListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ServerCredListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ServerCredListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
