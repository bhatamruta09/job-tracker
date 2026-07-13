package com.springboot.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;

import com.springboot.demo.model.JobApplication;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long>, JpaSpecificationExecutor<JobApplication>  {


    @Query("SELECT j.portal, COUNT(j) FROM JobApplication j GROUP BY j.portal")
    List<Object[]> countJobsByPortal();
}
