package com.pfep.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AttendanceResultDTO {
    private boolean valid;
    private String message;
    private TicketDTO ticket;
}
