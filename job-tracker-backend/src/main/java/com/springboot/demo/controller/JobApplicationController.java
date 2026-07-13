package com.springboot.demo.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.springboot.demo.model.JobApplication;
import com.springboot.demo.service.JobApplicationService;
import java.util.List;
import java.util.Map;

//@CrossOrigin(origins = "http://localhost:4200") // allow frontend
@RestController 
@RequestMapping("/api/jobs/")
public class JobApplicationController {

	@Autowired
	private JobApplicationService service;
	
	/*@GetMapping
    public List<JobApplication> getAll() { return service.getAll(); }*/
	
	@GetMapping
	public List<JobApplication> getJobs(
	        @RequestParam(required = false) String status,
	        @RequestParam(required = false) String portal
	) {
		return service.getJobs(status, portal);
	}
	    
	@PostMapping
	public ResponseEntity<JobApplication> create(@RequestBody JobApplication job) {
	    JobApplication saved = service.save(job);
	    return ResponseEntity.status(201).body(saved);
	}

    @GetMapping("/{id}")
    public ResponseEntity<JobApplication> getById(@PathVariable Long id) {
        return service.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<JobApplication> update(@PathVariable Long id, @RequestBody JobApplication job) {
        return service.getById(id).map(existing -> {
            job.setId(id);
            return ResponseEntity.ok(service.save(job));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> delete(@PathVariable Long id) {
        return service.getById(id).map(existing -> {
            service.delete(id);
            return ResponseEntity.<Void>noContent().build();
        }).orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/per-portal")
    public List<Map<String, Object>> getJobsPerPortal() {
        return service.getJobsPerPortal();
    }
    
   }
