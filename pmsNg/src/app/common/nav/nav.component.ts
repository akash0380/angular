import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {
  sidebarFlag=false;
  constructor() { }
  @Output() shareSibebarStatusEvent=new EventEmitter<boolean>();
  ngOnInit(): void {
  }

  setSidebarStatus(){
    this.sidebarFlag=!this.sidebarFlag;
    this.shareSibebarStatusEvent.emit(this.sidebarFlag);
  }

}
