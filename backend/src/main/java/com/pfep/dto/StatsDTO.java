package com.pfep.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StatsDTO {
    private long totalUsers;
    private long totalEvents;
    private long totalTickets;
    private long usedTickets;
    private double attendanceRate;
}
