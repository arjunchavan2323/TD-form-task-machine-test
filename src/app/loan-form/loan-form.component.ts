import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-loan-form',
  templateUrl: './loan-form.component.html',
  styleUrls: ['./loan-form.component.scss']
})
export class LoanFormComponent implements OnInit {
@ViewChild('loanform') loanform!:NgForm
  constructor() { }

  ngOnInit(): void {
  }


  onsubmit(){
   if(this.loanform.invalid){
    this.loanform.control.markAllAsTouched()
   } else{
    console.log(this.loanform);
    
   }
  }

}
