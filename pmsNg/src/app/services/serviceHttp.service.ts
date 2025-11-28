import { Config } from '../config/config';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from "@angular/common/http";
import { Injectable } from '@angular/core';
import { throwError } from 'rxjs';
import { catchError, delay, retry } from 'rxjs/operators';

@Injectable()
export class ServiceHttp {

    constructor(private httpClient: HttpClient) { }

    getResponse(methodType: String, url: String, data = null) {
        let uri = Config.BASE_URL + url;
        Config.errBlock=false;
        const header = new HttpHeaders();
        header.append('Content-Type', 'application/json; charset=utf-8');
        header.append('Access-Control-Allow-Origin', '*');
        const options = { headers: header }

        if (methodType == "GET") {
            return this.httpClient.get(uri, options).pipe(delay(Config.delayTime), retry(Config.retry), catchError(this.handleError));
        } else if (methodType == "POST") {
            return this.httpClient.post(uri, data, options).pipe(retry(Config.retry), catchError(this.handleError));
        } else if (methodType == "PUT") {
            return this.httpClient.put(uri, data, options).pipe(retry(Config.retry), catchError(this.handleError));
        } else if (methodType == "DELETE") {
            return this.httpClient.delete(uri, options).pipe(retry(Config.retry), catchError(this.handleError));
        }
    }

    handleError(error: HttpErrorResponse) {
        let msg=null;
        if(error instanceof HttpErrorResponse){
            msg=error.message;
            Config.errBlock=true;
        }else{
            msg="ServerError";
            Config.errBlock=true;
        }
        if(Config.errBlock){
            console.log("server error occured", msg); 
        }
        return throwError(error);
    }

}