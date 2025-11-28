import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Config } from '../../config/config';
import { ServiceHttp } from '../../common/service-http.service';
import { Response } from '../../models/response';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private serviceHttp:ServiceHttp) { }
  public API_URL: string = Config.BASE_URL;

  getAllUsers(): Observable<Response> {
    return this.serviceHttp.getResponse('users/list', 'GET', 0, null);
  }

  updateUsers(data): Observable<Response> {
    return this.serviceHttp.getResponse('users/update', 'PUT', 0, data);
  }

  getUserById(id: number): Observable<Response> {
    return this.serviceHttp.getResponse('users/'+id, 'GET', 0, null);
  }
  
}
