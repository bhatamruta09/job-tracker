import { Component, Input, OnInit } from '@angular/core';
import { JobApplication, JobService } from '../services/job.service';
import { ChartOptions, ChartType, ChartData } from 'chart.js';
import { Router } from '@angular/router';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  jobs: JobApplication[] = [];

   // Pie chart configuration
  public pieChartLabels: string[] = ['Applied', 'Interview', 'Offer', 'Rejected'];
  public pieChartData: any[] = [{ data: [10, 5, 3, 7],
    backgroundColor: [
    '#42A5F5', // Applied → Blue
    '#66BB6A', // Interview → Green
    '#FFCA28', // Offer → Amber
    '#EF5350'  // Rejected → Red
    ] 
  }]; 
  public pieChartType = 'pie';
  public pieChartLegend = true;

  // --- Portal Pie Chart ---
  public portalChartLabels: string[] = [];
  public portalChartData: any[] = [{ data: [], backgroundColor: [] }];
  public portalChartType = 'pie';
  public portalChartLegend = true;

  // KPI
  public totalJobs = 0;
  public jobsApplied = 0;
  public jobsRejected = 0;
  public jobsInterviewed = 0;

   // Bar chart for jobs per week
  public barChartLabels: string[] = [];
  public barChartData: any[] = [{ data: [], label: 'Jobs Applied' }];
  public barChartType = 'bar';
  public barChartLegend = true;
  public barChartOptions: any = {
    responsive: true,
    scales: {
      yAxes: [{
        ticks: { beginAtZero: true,
            callback: function(value: number) {
          return Number.isInteger(value) ? value : null; // only show integers
        }
        }
      }]
    }
  };

  constructor(private jobService: JobService, private router: Router) { }

  ngOnInit(): void {  
    this.jobService.loadJobs(); // safe — will skip if cached
    this.jobService.jobs$.pipe(take(1)).subscribe(jobs => {
      this.jobs = jobs;
      this.updateKPI();
      this.updateChart();
      this.loadPortalChart();
    });
  }

  private updateKPI() {
    const statusCounts = { Applied: 0, Interview: 0, Offer: 0, Rejected: 0 };
    this.jobs.forEach(job => {
      if (statusCounts[job.status] !== undefined) {
        statusCounts[job.status]++;
      }
    });

    this.totalJobs = this.jobs.length;
    this.jobsApplied = statusCounts['Applied'];
    this.jobsRejected = statusCounts['Rejected'];
    this.jobsInterviewed = statusCounts['Interview'];
  }

  private updateChart() {
    // Count jobs by status
    const statusCounts = { Applied: 0, Interview: 0, Offer: 0, Rejected: 0 };
    this.jobs.forEach(job => {
      if (statusCounts[job.status] !== undefined) {
        statusCounts[job.status]++;
      }
    });
    this.pieChartData = [{
      data: [
        statusCounts['Applied'],
        statusCounts['Interview'],
        statusCounts['Offer'],
        statusCounts['Rejected']
      ],  backgroundColor: [
    '#42A5F5', // Applied → Blue
    '#66BB6A', // Interview → Green
    '#FFCA28', // Offer → Amber
    '#EF5350'  // Rejected → Red
    ] 
    }];

    //bar chart(per month)
    if (!this.jobs || this.jobs.length === 0) return;

    const grouped = this.groupJobsByMonth(this.jobs);
    this.barChartLabels = grouped.labels;
    this.barChartData = [{ data: grouped.data, label: 'Jobs Applied' }];
  }

  private loadPortalChart() {
    this.jobService.getJobsPerPortal().subscribe(data => {
      this.portalChartLabels = data.map(d => d.portal);
       // Define brand colors for portals
    const colorMap: { [key: string]: string } = {
      'LinkedIn': '#0077B5',   // LinkedIn Blue
      'Indeed': '#2164F4',     // Indeed Blue
      'Xing': '#0CAA41',  // Xing Green
      'Stepstone': '#6A1B9A',    // Stepstone Purple
      'Other': '#FF9800'       // Orange fallback
    };
    const values = data.map(d => d.count);
    const colors = data.map(d => colorMap[d.portal] || '#9E9E9E'); // Grey for unknown

      this.portalChartData = [{
        data: values,
        backgroundColor: colors
      }];
    });
  }

  //Bar chart per month
  private groupJobsByMonth(jobs: JobApplication[]) {
    const counts: { [month: string]: number } = {};
    jobs.forEach(job => {
      const date = new Date(job.dateApplied);
      const month = `${date.getFullYear()}-${('0' + (date.getMonth() + 1)).slice(-2)}`;
      if (!counts[month]) counts[month] = 0;
      counts[month]++;
    });
    const labels = Object.keys(counts).sort();
    const data = labels.map(month => counts[month]);
    return { labels, data };
  }

  /*Mathod to navigate with filters: 
  filterType can be 'status', 'portal', or 'company'.
  filterValue is the value you want pre-selected.*/

  goToJobsWithFilter(filterType: string, filterValue: string) {
    const queryParams: any = {};
    if (filterType && filterValue) 
      queryParams[filterType] = filterValue;
    this.router.navigate(['/jobs'], { queryParams }).then(success => {
      if (!success) {
        console.warn('Navigation cancelled or duplicate.');
    }
  });
}

onStatusPieChartClick(event: any) {
  const activePoints = event.active;
  if (activePoints && activePoints.length > 0) {
    const chart = activePoints[0]._chart;
    const index = activePoints[0]._index;
    const label = chart.data.labels[index];  // e.g., 'Applied', 'Interview'
    this.goToJobsWithFilter('status', label);
  }
}

onPortalPieChartClick(event: any) {
  const activePoints = event.active;
  if (activePoints && activePoints.length) {
    const chart = activePoints[0]._chart;
    const index = activePoints[0]._index;
    const portalName = chart.data.labels[index]; // e.g., 'LinkedIn'
    this.goToJobsWithFilter('portal', portalName);
  }
}

}
