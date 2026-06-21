import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent implements OnInit {
@ViewChild('employeeform') employeeform!:NgForm
  constructor() { }

  ngOnInit(): void {
  }

  onsubmit(){
    if(this.employeeform.invalid){
      this.employeeform.control.markAllAsTouched()
    }else{
      console.log(this.employeeform);
      
    }
  }

}
