import { Request } from './../models/request';
import { Injectable } from '@angular/core';
import { ServiceHttp } from './serviceHttp.service';

@Injectable()
export class ServerCredService {
    constructor(private serviceHttp: ServiceHttp) { }

    getList(request:Request) {
        return this.serviceHttp.getResponse("POST", "servercred/list", request);
    }

}