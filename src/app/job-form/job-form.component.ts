import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-job-form',
  templateUrl: './job-form.component.html',
  styleUrls: ['./job-form.component.scss']
})
export class JobFormComponent implements OnInit {
@ViewChild('jobform') jobform!:NgForm
  constructor() { }

  ngOnInit(): void {
  }

  onsubmit(){
if(this.jobform.invalid){
  this.jobform.control.markAllAsTouched()
}else{
  console.log(this.jobform);
  
}
  }

  skillsArr = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "Angular"
]


  experienceArr = [
  "Fresher",
  "0-1 Months",
  "1-3 Months",
  "3-6 Months",
  "6-9 Months",
  "9-12 Months",
  "0-1 Year",
  "Internship Experience",
  "Trainee Experience",
  "Entry Level Experience"
]

}
