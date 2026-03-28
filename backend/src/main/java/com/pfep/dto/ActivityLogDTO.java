package com.pfep.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ActivityLogDTO {
    private Long id;
    private String action;
    private String description;
    private String userEmail;
    private String entityType;
    private Long entityId;
    private LocalDateTime createdAt;
}
