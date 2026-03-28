package com.pfep.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsDTO {
    private Long eventId;
    private String eventTitle;
    private int capacity;
    private long registered;
    private long attended;
    private long cancelled;
    private double attendanceRate;
    private double occupancyRate;
}
