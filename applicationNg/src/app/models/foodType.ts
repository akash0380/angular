import { Food } from './food';

export class FoodType {
  public food_type_id: number;
  public name: string;
  public status: boolean;
  public food: Food[];
}
