import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductComponent } from './product/product.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,CommonModule,ProductComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
  title = 'my-first-project';

  items=["c","cpp","java"];

  

  addItem()
  {
    this.items.push("Oracle");
    this.items.push(".net");
  }

  removeItem(item:string)
  {
    let pos=this.items.findIndex(e=>e==item);
    this.items.splice(pos,1);
  }

}
