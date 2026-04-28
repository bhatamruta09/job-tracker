import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { JobApplication, JobService } from '../services/job.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
/*
  jobs: JobApplication[]= [];
  addFormVisible = false;
  selectedJob: JobApplication = {
    company: '',
    position: '',
    status: '',
    dateApplied: '',
    notes: ''
  };
  isEdit = false;
  constructor(private router: Router, private jobService: JobService ) { }*/
  ngOnInit(): void {
     // Load initial jobs here (instead of in JobListComponent)
  //this.jobService.getJobs().subscribe(data => {
   // this.jobs = data;
  //});
  }
/*
  goToAddForm() {
      this.selectedJob = { company: '', position: '', status: '', dateApplied: '', notes: '' };
      this.isEdit = false;            // ensure form is in add mode
      this.addFormVisible = true;     // show form
  }

  onJobAdded(job: JobApplication) {
    this.jobService.createJob(job).subscribe(savedJob => {
      this.jobs = [...this.jobs, savedJob]; // ✅ reassign new array
      this.addFormVisible = false;
    }, error => {
      console.error('Error saving job:', error);
    });
  }
  onEditJob(job: JobApplication) {
    this.selectedJob = { ...job };  // copy to avoid mutating list
    this.isEdit = true;             // tells form it’s edit mode
    this.addFormVisible = true;     // show the form
  }

  onJobUpdated(updatedJob: JobApplication) {
    this.selectedJob = { ...updatedJob }; // copy to avoid mutating list directly
    this.isEdit = true;            // form knows it is edit mode
    this.addFormVisible = true;    // show the form

    const index = this.jobs.findIndex(j => j.id === updatedJob.id);
    if (index !== -1) {
      this.jobs[index] = updatedJob;   // replace the job in the list
      this.jobs = [...this.jobs];      // force Angular change detection
    }
    this.addFormVisible = false;       // hide the form
    this.isEdit = false;               // reset edit mode
    this.selectedJob = null;           // reset selected job
  }

  onDeleteJob(id: number) {
    /*this.jobService.deleteJob(id).subscribe(() => {
      this.jobs = this.jobs.filter(j => j.id !== id); // ✅ update local array
    });*//*
    console.log("Deleting job with id ondelete in homecomponent.ts:", id);
    this.jobService.deleteJob(id).subscribe({
      next: () => {
        this.jobs = this.jobs.filter(j => j.id !== id);  // ✅ update list
        console.log("Deleted successfully, updated list:", this.jobs);
      },
      error: err => {
        console.error("Error deleting job:", err);
      }
    });
  }*/
}
