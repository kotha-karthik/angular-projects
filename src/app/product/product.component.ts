import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EditComponent } from './edit/edit.component';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule,EditComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
  products=[ 
            {id:1001,name:"dell",price:5400}, 
            {id:1002,name:"samsung",price:3400},
            {id:1003,name:"lg",price:6400},
  ];
}
