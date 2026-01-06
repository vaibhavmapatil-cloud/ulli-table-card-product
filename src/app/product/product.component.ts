import { Component, OnInit } from '@angular/core';
import { products } from '../shared/const/data';
import { Ipro } from '../shared/models/int';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  imageUrl: any;

  constructor() { }
  product: Array<Ipro> = products
  ngOnInit(): void {
  }

}
