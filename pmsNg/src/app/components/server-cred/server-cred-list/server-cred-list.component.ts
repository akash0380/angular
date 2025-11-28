import { ServerCred } from './../../../models/serverCred';
import { Component, OnInit } from '@angular/core';
import { ServerCredService } from '../../../services/serverCred.service';
import { HttpClient } from "@angular/common/http";
import { Response } from '../../../models/response';
import { Request } from '../../../models/request';

@Component({
  selector: 'app-server-cred-list',
  templateUrl: './server-cred-list.component.html',
  styleUrls: ['./server-cred-list.component.css'],
  providers: [ServerCredService] 
})

export class ServerCredListComponent implements OnInit {

  constructor(private http: HttpClient, private serverCredService: ServerCredService) { }
  serverCredList = new Array<ServerCred>();

  request=new Request();

  ngOnInit(): void {
     this.serverCredService.getList(this.request).subscribe((response: Response)=>{
      this.serverCredList=response.data.servercred;
    });  
  }

}
