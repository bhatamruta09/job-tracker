import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { JobApplication, JobService } from 'src/app/services/job.service';

@Component({
  selector: 'app-job-form',
  templateUrl: './job-form.component.html',
  styleUrls: ['./job-form.component.css']
})
export class JobFormComponent implements OnInit {
  job: JobApplication = {
    company: '',
    position: '',
    portal: '',
    status: '',
    dateApplied: '',
    notes: ''
  };
  isEdit = false;

  constructor(private jobService: JobService, private route: ActivatedRoute, private router: Router) { }
  
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.jobService.getJob(+id).subscribe(data => this.job = data);
    }
  }

  saveJob() {
     if (!this.job.company.trim() || !this.job.position.trim()) return;

    if (this.isEdit) {
      this.jobService.updateJob(this.job).subscribe(() => {
        this.router.navigate(['/jobs']); // Navigate back to job list
      });
    } else {
      this.jobService.createJob(this.job).subscribe(() => {
        this.router.navigate(['/jobs']); // Navigate back to job list
      });
    }
  }

  cancelForm() {
     this.router.navigate(['/jobs']); // Navigate back to job list
  }
}
