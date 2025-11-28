import { Component, OnInit } from '@angular/core';
import { ServerCred } from 'src/app/models/serverCred';

import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic';  


@Component({
  selector: 'app-server-cred-add',
  templateUrl: './server-cred-add.component.html',
  styleUrls: ['./server-cred-add.component.css']
})
export class ServerCredAddComponent implements OnInit {
  public Editor = ClassicEditor;
  serverCred= new ServerCred();

  constructor() { }

  ngOnInit(): void {
    this.serverCred.remark="";
  }

  onSubmit(){
    console.log("this form is just submitted", this.serverCred.username, this.serverCred.domain, this.serverCred.remark);
  }
  
}
