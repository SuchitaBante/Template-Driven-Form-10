import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackBarService } from '../../services/snackBar.service';

interface IProduct {
  productName: string;
  category: string;
  price: number;
  quantity: number;
  description: string;
}
@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent {

  constructor(private _snackBar: SnackBarService) { }

  productArr: IProduct[] = [];

  onSubmit(productForm: NgForm): void {
    if (productForm.valid) {
      const newProduct: IProduct = {
        productName: productForm.value.productName,
        category: productForm.value.category,
        price: productForm.value.price,
        quantity: productForm.value.quantity,
        description: productForm.value.description
      };
      this.productArr.push(newProduct);
      this._snackBar.opensnackbar("The Product is Added successfully...")
      console.log(newProduct);
      console.log(this.productArr);

      productForm.reset();
    }
  }
}
