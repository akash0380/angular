import { Component, OnInit } from '@angular/core';
import { ServerCred } from '../../models/serverCred';
import { ServerCredService } from '../../services/serverCred.service';
import { HttpClient } from "@angular/common/http";
import { Response } from '../../models/response';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}