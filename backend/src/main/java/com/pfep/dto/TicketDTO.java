package com.pfep.dto;

import com.pfep.enums.TicketStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TicketDTO {
    private Long id;
    private String qrCode;
    private TicketStatus status;
    private Long eventId;
    private String eventTitle;
    private String eventLocation;
    private LocalDateTime eventStartDate;
    private Long participantId;
    private String participantEmail;
    private String participantName;
    private LocalDateTime reservedAt;
    private LocalDateTime usedAt;
    private String qrCodeImage;
}
