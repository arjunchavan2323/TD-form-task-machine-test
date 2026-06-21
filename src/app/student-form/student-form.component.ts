import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  @ViewChild('studentform') studentform!:NgForm
gendrerArr=["Male", "Female"]
DropdownArr=[
  "Angular dev",
  "Fullstack dev",
  "Software dev"
]
  constructor() { }

  ngOnInit(): void {
  }

  studentfor1m(){
if(this.studentform.invalid){
  this.studentform.control.markAllAsTouched()
}else{
  console.log(this.studentform);
  
}
  }

}
