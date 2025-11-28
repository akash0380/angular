import { FieldErrors } from './fieldErrors';
export class Response {

  public status: number;
  public message: string;
  public path: String;
  public code: String;
  public data: any;
  public fieldErrors: FieldErrors[];

}
