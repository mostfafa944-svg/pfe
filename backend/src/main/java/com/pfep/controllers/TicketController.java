package com.pfep.controllers;

import com.pfep.dto.AttendanceResultDTO;
import com.pfep.dto.QrValidateRequest;
import com.pfep.dto.TicketDTO;
import com.pfep.services.TicketService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
@Tag(name = "Tickets")
public class TicketController {

    private final TicketService ticketService;

    @PostMapping("/reserve/{eventId}")
    @PreAuthorize("hasRole('PARTICIPANT')")
    @Operation(summary = "Reserve a ticket for an event")
    public ResponseEntity<TicketDTO> reserve(@PathVariable Long eventId) {
        return ResponseEntity.ok(ticketService.reserve(eventId));
    }

    @GetMapping("/my-tickets")
    @PreAuthorize("hasRole('PARTICIPANT')")
    @Operation(summary = "Get current participant's tickets")
    public ResponseEntity<List<TicketDTO>> getMyTickets() {
        return ResponseEntity.ok(ticketService.getMyTickets());
    }

    @PatchMapping("/{id}/cancel")
    @PreAuthorize("hasRole('PARTICIPANT')")
    @Operation(summary = "Cancel a ticket")
    public ResponseEntity<TicketDTO> cancel(@PathVariable Long id) {
        return ResponseEntity.ok(ticketService.cancel(id));
    }

    @PostMapping("/validate")
    @PreAuthorize("hasRole('ORGANIZER')")
    @Operation(summary = "Validate QR code at event entrance")
    public ResponseEntity<AttendanceResultDTO> validateQr(@RequestBody QrValidateRequest request) {
        return ResponseEntity.ok(ticketService.validateQr(request.getQrCode()));
    }

    @GetMapping("/event/{eventId}")
    @PreAuthorize("hasAnyRole('ORGANIZER', 'ADMIN')")
    @Operation(summary = "Get all tickets for an event")
    public ResponseEntity<List<TicketDTO>> getByEvent(@PathVariable Long eventId) {
        return ResponseEntity.ok(ticketService.getTicketsByEvent(eventId));
    }
}
