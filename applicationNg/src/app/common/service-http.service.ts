import { Injectable } from '@angular/core';
import { Http, Response, Headers, RequestOptions, RequestMethod } from '@angular/http';
import { Observable } from 'rxjs/Rx';
import 'rxjs/add/operator/catch';
import 'rxjs/add/operator/map';
import { Config } from '../config/config';
import { Subject } from 'rxjs/Subject';
import { Router } from '@angular/router';

@Injectable()
export class ServiceHttp {
    
    constructor(private _http: Http, private router: Router) { }
    
	public loading = new Subject<{ loading: boolean, hasError: boolean, hasMsg: string }>();
	url: string;

	getResponse(second_url: String, method: String, head: number = 0, data = null): any {
		this.url = Config.BASE_URL + second_url;
		let headers = new Headers();
		headers.append('Content-Type', 'application/json; charset=utf-8');
		headers.append('Access-Control-Allow-Origin', '*');
		let options = new RequestOptions({ headers: headers });
		if (method == 'GET') {
			return this._http.get(this.url, options).map(res => { return this.extractData(res, this._http); }).catch(this.handleError);
		} else if (method == 'POST') {
			return this._http.post(this.url, data, options).map(res => { return this.extractData(res, this._http); }).catch(this.handleError);
		} else if (method == 'PUT') {
			return this._http.put(this.url, data, options).map(res => { return this.extractData(res, this._http); }).catch(this.handleError);
		} else if (method == 'DELETE') {
			return this._http.delete(this.url, options).map(res => { return this.extractData(res, this._http); }).catch(this.handleError);
		}
	}

	private extractData(res: Response, httpLocal: Http) {
		let body = res.json();
		if (body.status == 401) {
			console.log(body);
			console.log("Calling CLient LogIn: implicitly");
		}
		if (body.status == 403) {
            //open access denied popup
		}
		return body;
	}
    
	private handleError(error: Response | any) {
        console.log(error);
		let errMsg: string;
		if (error instanceof Response) {
            if (error.status == 403) {
                //open access denied popup
			}
			const body = error.json() || '';
			const err = body.error || JSON.stringify(body);
			errMsg = `${error.status} - ${error.statusText || ''} ${err}`;
		} else {
			errMsg = error.message ? error.message : error.toString();
		}
		console.error(errMsg);
		return Observable.throw(errMsg);
	}
}
