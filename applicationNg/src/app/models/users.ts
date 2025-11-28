import {Status} from './status';
import {FoodType} from './foodType';

export class Users {

  public id: number;
  public name: string;
  public email: string;
  public password: string;
  public status: Status;
  public foodtype: FoodType;
  public updatedAt: any;
  public updatedBy: number;
  public createdAt: any;
  public createdBy: number;

}
