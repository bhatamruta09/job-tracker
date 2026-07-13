package com.springboot.demo.model;

import java.time.LocalDate;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

import lombok.Data;

@Data
@Entity
@Table(name = "job_applications")
public class JobApplication {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank(message = "Company is required")
    private String company;
    @NotBlank(message = "Position is required")
    private String position;
    @NotNull(message = "Status is required")
    private String status;
    @NotNull(message = "Date applied is required")
    private LocalDate dateApplied;
    @NotBlank(message = "Portal is required")
    private String portal; 
    private String notes;
	
	 public JobApplication() {}

	public JobApplication(Long id, String company, String position, String status, LocalDate dateApplied,
			String notes, String portal) {
		this.id = id;
		this.company = company;
		this.position = position;
		this.status = status;
		this.dateApplied = dateApplied;
		this.notes = notes;
		this.portal = portal;
	}
    
    
}