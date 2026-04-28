package com.springboot.demo.model;

import org.springframework.data.jpa.domain.Specification;

public class JobApplicationSpecs {

	public static Specification<JobApplication> hasStatus(String status) {
        return (root, query, builder) ->
                (status == null || status.isEmpty()) ? null : builder.equal(root.get("status"), status);
    }

    public static Specification<JobApplication> hasPortal(String portal) {
        return (root, query, builder) ->
                (portal == null || portal.isEmpty()) ? null : builder.equal(root.get("portal"), portal);
    }
}
