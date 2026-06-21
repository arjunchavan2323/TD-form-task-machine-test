import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-e-commerce-form',
  templateUrl: './e-commerce-form.component.html',
  styleUrls: ['./e-commerce-form.component.scss']
})
export class ECommerceFormComponent implements OnInit {
@ViewChild('ecommerce') ecommerce!:NgForm
  constructor() { }

  ngOnInit(): void {
  }

  ratingArr=['1', '2', '3', '4']

  onsubmit(){
if(this.ecommerce.invalid){
  this.ecommerce.control.markAllAsTouched()
}else{
  console.log(this.ecommerce

  );
  
}
  }

}
