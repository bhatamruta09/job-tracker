import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { JobApplication, JobService } from 'src/app/services/job.service';

@Component({
  selector: 'app-job-list',
  templateUrl: './job-list.component.html',
  styleUrls: ['./job-list.component.css']
})
export class JobListComponent implements OnInit {

  jobs: JobApplication[] = [];
    // Filter variables
  selectedStatus: string = '';
  selectedPortal: string = '';
  companySearch: string = '';
  filteredJobs: JobApplication[] = [];//client side company search

  statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];
  portals = ['LinkedIn', 'Indeed', 'Xing', 'Stepstone', 'Other'];
  private suppressUrlUpdate = false; //  prevent URL-change loops

  constructor(private jobService: JobService, private router: Router, private route: ActivatedRoute ) { }
 
  ngOnInit(): void {
    //  Load jobs if not already cached
    this.jobService.loadJobs().subscribe(jobs => {
      this.jobs = jobs;
      this.applyFiltersFromQueryParams();
    });

    // Apply filters when query params change (from dashboard)
    this.route.queryParams.subscribe(params => {
      if (this.suppressUrlUpdate) return; // prevent feedback loops
      this.selectedStatus = params['status'] || '';
      this.selectedPortal = params['portal'] || '';
      this.companySearch = params['company'] || '';
      this.applyFiltersFromQueryParams();
    });
  }

//Apply Filters Based on Query Params
  private applyFiltersFromQueryParams(): void {
    let filtered = [...this.jobService['jobsSubject'].value]; // current cache

    if (this.selectedStatus  && this.selectedStatus !== 'All') {
      filtered = filtered.filter(j => j.status === this.selectedStatus);
    }
    if (this.selectedPortal && this.selectedPortal !== 'All') {
      filtered = filtered.filter(j => j.portal === this.selectedPortal);
    }
    if (this.companySearch.trim()) {
      filtered = filtered.filter(j =>
        j.company.toLowerCase().includes(this.companySearch.toLowerCase())
      );
    }
    this.filteredJobs = filtered;
  }

/** Filter jobs by status/portal When user changes dropdowns manually */
  filterJobs(): void {
   this.suppressUrlUpdate = true;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        status: this.selectedStatus || null,
        portal: this.selectedPortal || null,
        company: this.companySearch || null
      },
      queryParamsHandling: 'merge'
    }).finally(() => (this.suppressUrlUpdate = false));

    this.applyFiltersFromQueryParams();
  }

  applyCompanyFilter(): void {
    if (this.companySearch && this.companySearch.trim() !== '') {
      this.filteredJobs = this.jobs.filter(job =>
        job.company.toLowerCase().includes(this.companySearch.toLowerCase())
      );
    } else {
      this.filteredJobs = [...this.jobs]; // no company filter → show all
    }
  }

  onCompanySearch(): void {
    this.filterJobs();
  }
  /** Reset filters */
  resetFilters(): void {
    this.selectedStatus = '';
    this.selectedPortal = '';
    this.companySearch = '';
    this.filteredJobs = [...this.jobService['jobsSubject'].value];

    this.router.navigate([], { relativeTo: this.route });
  }

  goToAddForm() {
    this.router.navigate(['/jobs/add']);
  }

  goToEditForm(id: number) {
    this.router.navigate(['/jobs/edit/', id]);
  }

  deleteJob(id: number) {
    //this.jobService.deleteJob(id).subscribe();  // auto updates the list
    if (confirm('Are you sure you want to delete this job?')) {
      this.jobService.deleteJob(id).subscribe({
        error: (err) => console.error('Delete failed', err)
      });
    }
  }
  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'applied': return 'status-applied';
      case 'interview': return 'status-interview';
      case 'offer': return 'status-offer';
      case 'rejected': return 'status-rejected';
      default: return '';
    }
  }
}
