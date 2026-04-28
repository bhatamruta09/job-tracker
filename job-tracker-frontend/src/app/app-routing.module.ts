import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { JobFormComponent } from './jobs/job-form/job-form.component';
import { HomeComponent } from './home/home.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { JobListComponent } from './jobs/job-list/job-list.component';


const routes: Routes = [
  {path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  {path: 'jobs', component: JobListComponent},
  {path: 'dashboard', component: DashboardComponent },
  {path: 'jobs/add', component: JobFormComponent },       // add job
  {path: 'jobs/edit/:id', component: JobFormComponent }, // edit job
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
