import { Component, OnInit } from '@angular/core';
import { Users } from '../../models/users';
import { UsersService } from './users.service';
import { environment } from '../../../environments/environment';
import { Status } from '../../models/status';
// import for date picker starts
import {MAT_MOMENT_DATE_FORMATS, MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material/core';
// import for date picker ends

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
  providers: [{provide: MAT_DATE_LOCALE, useValue: 'ja-JP'},
  {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
  {provide: MAT_DATE_FORMATS, useValue: MAT_MOMENT_DATE_FORMATS}]
})

export class UsersComponent implements OnInit {
  constructor(private userService: UsersService) { }
  userData = new Users();
  ngOnInit() {
    this.getAllUsers();
    }
  env = environment;
  hide: string='password';
  tmpDelId: number=0;
  usersList = new Array<Users>();
  getAllUsers() {
    this.userService.getAllUsers().subscribe(response => {
      if (response.status == 200) {
        this.dataSource = response.data.users;
        this.env.isContentLoading = false;
      }
    }, error => {
      console.log("Error!! ", error.message);
    });
  }

  getUserById(){
    this.userService.getUserById(this.tmpDelId).subscribe(response => {
      if (response.status == 200) {
        this.userData = response.data.users;
      }
    }, error => {
      console.log("Error!! ", error.message);
    });
  }

  setActionSource(idToset: number){
    this.tmpDelId=idToset;
    this.getUserById();
  }

  

  delUser(){
    console.log("hi current tmp value for delete "+this.tmpDelId);
    //set status to deactive start
    let statusUpdate=new Status();
    statusUpdate.name="Deactive";
    statusUpdate.status=true;
    statusUpdate.status_id=2;
    //set status to deactive end
    this.userData.status=statusUpdate;
    this.userService.updateUsers(this.userData).subscribe(response => {
      if (response.status == 200) {
        this.userData = response.data.users;
        console.log("the data we got in return",this.userData);
      }
    }, error => {
      console.log("Error!! ", error.message);
    });
  }
  
  displayedColumns: string[] = ['name', 'email', 'password', 'status', 'actions'];
  dataSource = this.usersList;
}