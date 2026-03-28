package com.pfep.services;

import com.pfep.dto.AttendanceResultDTO;
import com.pfep.dto.TicketDTO;
import com.pfep.enums.EventStatus;
import com.pfep.enums.TicketStatus;
import com.pfep.models.Event;
import com.pfep.models.Ticket;
import com.pfep.models.User;
import com.pfep.repositories.EventRepository;
import com.pfep.repositories.TicketRepository;
import com.pfep.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TicketService {

    private final TicketRepository ticketRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final QrCodeService qrCodeService;
    private final EmailService emailService;
    private final ActivityLogService activityLogService;

    @Transactional
    public TicketDTO reserve(Long eventId) {
        User participant = getCurrentUser();
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        if (event.getStatus() != EventStatus.PUBLISHED) {
            throw new RuntimeException("Event is not available for booking");
        }

        if (event.getAvailableSeats() <= 0) {
            throw new RuntimeException("No seats available");
        }

        boolean alreadyReserved = ticketRepository.existsByParticipantAndEventAndStatusNot(
                participant, event, TicketStatus.CANCELLED);
        if (alreadyReserved) {
            throw new RuntimeException("You already have a ticket for this event");
        }

        String qrData = qrCodeService.generateQrCodeData();
        Ticket ticket = Ticket.builder()
                .qrCode(qrData)
                .event(event)
                .participant(participant)
                .build();

        ticketRepository.save(ticket);
        emailService.sendTicketConfirmation(ticket);
        activityLogService.log("RESERVE_TICKET", "Ticket reserved for: " + event.getTitle(),
                participant.getEmail(), "TICKET", ticket.getId());

        return toDTO(ticket);
    }

    public List<TicketDTO> getMyTickets() {
        User participant = getCurrentUser();
        return ticketRepository.findByParticipant(participant).stream().map(this::toDTO).toList();
    }

    @Transactional
    public TicketDTO cancel(Long ticketId) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        String email = getCurrentUser().getEmail();
        if (!ticket.getParticipant().getEmail().equals(email)) {
            throw new RuntimeException("Access denied");
        }

        if (ticket.getStatus() == TicketStatus.USED) {
            throw new RuntimeException("Cannot cancel a used ticket");
        }

        ticket.setStatus(TicketStatus.CANCELLED);
        ticketRepository.save(ticket);
        emailService.sendTicketCancellation(ticket);
        activityLogService.log("CANCEL_TICKET", "Ticket cancelled for: " + ticket.getEvent().getTitle(),
                email, "TICKET", ticketId);

        return toDTO(ticket);
    }

    @Transactional
    public AttendanceResultDTO validateQr(String qrCode) {
        Ticket ticket = ticketRepository.findByQrCode(qrCode).orElse(null);

        if (ticket == null) {
            return AttendanceResultDTO.builder()
                    .valid(false)
                    .message("Invalid QR code — ticket not found")
                    .build();
        }

        if (ticket.getStatus() == TicketStatus.USED) {
            return AttendanceResultDTO.builder()
                    .valid(false)
                    .message("Ticket already used")
                    .ticket(toDTO(ticket))
                    .build();
        }

        if (ticket.getStatus() == TicketStatus.CANCELLED) {
            return AttendanceResultDTO.builder()
                    .valid(false)
                    .message("Ticket is cancelled")
                    .ticket(toDTO(ticket))
                    .build();
        }

        ticket.setStatus(TicketStatus.USED);
        ticket.setUsedAt(LocalDateTime.now());
        ticketRepository.save(ticket);

        activityLogService.log("VALIDATE_TICKET", "Ticket validated for: " + ticket.getEvent().getTitle(),
                SecurityContextHolder.getContext().getAuthentication().getName(), "TICKET", ticket.getId());

        return AttendanceResultDTO.builder()
                .valid(true)
                .message("Welcome! Ticket validated successfully")
                .ticket(toDTO(ticket))
                .build();
    }

    public List<TicketDTO> getTicketsByEvent(Long eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));
        return ticketRepository.findByEvent(event).stream().map(this::toDTO).toList();
    }

    private TicketDTO toDTO(Ticket ticket) {
        return TicketDTO.builder()
                .id(ticket.getId())
                .qrCode(ticket.getQrCode())
                .status(ticket.getStatus())
                .eventId(ticket.getEvent().getId())
                .eventTitle(ticket.getEvent().getTitle())
                .eventLocation(ticket.getEvent().getLocation())
                .eventStartDate(ticket.getEvent().getStartDate())
                .participantId(ticket.getParticipant().getId())
                .participantEmail(ticket.getParticipant().getEmail())
                .participantName(ticket.getParticipant().getFirstName() + " " + ticket.getParticipant().getLastName())
                .reservedAt(ticket.getReservedAt())
                .usedAt(ticket.getUsedAt())
                .qrCodeImage(qrCodeService.generateQrCodeBase64(ticket.getQrCode()))
                .build();
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
