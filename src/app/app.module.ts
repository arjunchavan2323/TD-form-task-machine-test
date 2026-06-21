import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StudentFormComponent } from './student-form/student-form.component';
import { EmployeeFormComponent } from './employee-form/employee-form.component';
import { JobFormComponent } from './job-form/job-form.component';
import { LoanFormComponent } from './loan-form/loan-form.component';
import { ECommerceFormComponent } from './e-commerce-form/e-commerce-form.component';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";


@NgModule({
  declarations: [
    AppComponent,
    StudentFormComponent,
    EmployeeFormComponent,
    JobFormComponent,
    LoanFormComponent,
    ECommerceFormComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MatButtonModule,
    MatCardModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
