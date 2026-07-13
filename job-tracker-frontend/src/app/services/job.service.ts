import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient, HttpParams} from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

export interface JobApplication {
  id?: number;
  company: string;
  position: string;
  portal: string;
  status: string;
  dateApplied: string;
  notes?: string;
}

@Injectable({
  providedIn: 'root'
})
export class JobService {

  //private apiUrl = 'http://localhost:8082/api/jobs/';
  private apiUrl = environment.apiUrl;
  private jobs: JobApplication[] = [];
    // Reactive job list
  private jobsSubject = new BehaviorSubject<JobApplication[]>([]);
  jobs$ = this.jobsSubject.asObservable();
  
  constructor(private http: HttpClient) {
    //this.loadJobs(); // initial load
  }

  /*private loadJobs() {
    //return this.jobs$; // components subscribe to this
    this.http.get<JobApplication[]>(this.apiUrl).subscribe(jobs => {
    this.jobsSubject.next(jobs);
  });
  }

  getJobs(): Observable<JobApplication[]> {
    return this.http.get<JobApplication[]>(this.apiUrl).pipe(
    tap(() => this.getJobs().subscribe()) // save them locally
  );
  }*/

  
  /** Load jobs without filters */
  /*loadJobs(): void {
    this.getJobs().subscribe(jobs => this.jobsSubject.next(jobs));
  }*/
 /** Load jobs only if not already cached */
loadJobs(forceReload: boolean = false): Observable<JobApplication[]> {
  if (this.jobsSubject.value.length > 0 && !forceReload) {
    // return cached data as observable
    return this.jobs$;
  }

  return this.getJobs().pipe(
    tap(jobs => this.jobsSubject.next(jobs))
  );
}

  /** Get jobs with optional filters */
  getJobs(status?: string, portal?: string): Observable<JobApplication[]> {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    if (portal) params = params.set('portal', portal);

    return this.http.get<JobApplication[]>(this.apiUrl, { params }).pipe(
      tap(jobs => {// Only update the shared BehaviorSubject if this is a full (unfiltered) load
        if (!status && !portal) {
          this.jobsSubject.next(jobs);
        }
      })
    );
  }

 createJob(job: JobApplication): Observable<JobApplication> {
    return this.http.post<JobApplication>(this.apiUrl, job).pipe(
      tap(newJob => {
        const current = this.jobsSubject.value;
        this.jobsSubject.next([...current, newJob]);
      })
    );
  }

  getJob(id: number): Observable<JobApplication> {
    return this.http.get<JobApplication>(`${this.apiUrl}${id}`);
  }

  updateJob(job: JobApplication): Observable<JobApplication> {
    return this.http.put<JobApplication>(`${this.apiUrl}${job.id}`, job).pipe(
      tap(updatedJob => {
        const current = this.jobsSubject.value.map(j =>
          j.id === updatedJob.id ? updatedJob : j
        );
        this.jobsSubject.next(current);
      })
    );
  }

  deleteJob(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}`).pipe(
      tap(() => {
        const current = this.jobsSubject.value.filter(j => j.id !== id);
        this.jobsSubject.next(current);
      })
    );
  }
 
  /** Get job counts grouped by portal */
  getJobsPerPortal(): Observable<{ portal: string; count: number }[]> {
    return this.http.get<{ portal: string; count: number }[]>(`${this.apiUrl}per-portal`);
  }

  getJobsSnapshot(): JobApplication[] {
  return this.jobsSubject.value;
}
}
