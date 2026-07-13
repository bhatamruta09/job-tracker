package com.springboot.demo.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import com.springboot.demo.model.JobApplication;
import com.springboot.demo.model.JobApplicationSpecs;
import com.springboot.demo.repository.JobApplicationRepository;


@Service
public class JobApplicationService {

	private final JobApplicationRepository repo;

	public JobApplicationService(JobApplicationRepository repo) {
	    this.repo = repo;
	}

	public List<JobApplication> getAll() { return repo.findAll(); }
	public JobApplication save(JobApplication job) { return repo.save(job); }
	public Optional<JobApplication> getById(Long id) { return repo.findById(id); }
	public void delete(Long id) { repo.deleteById(id); }
	public List<JobApplication> getJobs(String status, String portal) {
	        Specification<JobApplication> spec = Specification.where(JobApplicationSpecs.hasStatus(status))
	                                                          .and(JobApplicationSpecs.hasPortal(portal));
	        return repo.findAll(spec);
	    }
	public List<Map<String, Object>> getJobsPerPortal() {
	        List<Object[]> results = repo.countJobsByPortal();
	        List<Map<String, Object>> response = new ArrayList<>();

	        for (Object[] row : results) {
	            Map<String, Object> item = new HashMap<>();
	            item.put("portal", row[0]);
	            item.put("count", row[1]);
	            response.add(item);
	        }
	        return response;
	    }
	    
}
