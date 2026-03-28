package com.pfep.services;

import com.pfep.models.Event;
import com.pfep.models.Ticket;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Async
    public void sendTicketConfirmation(Ticket ticket) {
        try {
            Event event = ticket.getEvent();
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(ticket.getParticipant().getEmail());
            message.setSubject("Ticket Confirmed — " + event.getTitle());
            message.setText(
                "Hello " + ticket.getParticipant().getFirstName() + ",\n\n" +
                "Your ticket has been confirmed!\n\n" +
                "Event: " + event.getTitle() + "\n" +
                "Location: " + event.getLocation() + "\n" +
                "Date: " + event.getStartDate() + "\n" +
                "QR Code: " + ticket.getQrCode() + "\n\n" +
                "Please present this QR code at the entrance.\n\n" +
                "PFEP Team"
            );
            mailSender.send(message);
            log.info("Ticket confirmation sent to {}", ticket.getParticipant().getEmail());
        } catch (Exception e) {
            log.error("Failed to send email: {}", e.getMessage());
        }
    }

    @Async
    public void sendTicketCancellation(Ticket ticket) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(ticket.getParticipant().getEmail());
            message.setSubject("Ticket Cancelled — " + ticket.getEvent().getTitle());
            message.setText(
                "Hello " + ticket.getParticipant().getFirstName() + ",\n\n" +
                "Your ticket for \"" + ticket.getEvent().getTitle() + "\" has been cancelled.\n\n" +
                "PFEP Team"
            );
            mailSender.send(message);
        } catch (Exception e) {
            log.error("Failed to send cancellation email: {}", e.getMessage());
        }
    }

    @Async
    public void sendEventReminder(Ticket ticket) {
        try {
            Event event = ticket.getEvent();
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(ticket.getParticipant().getEmail());
            message.setSubject("Reminder: " + event.getTitle() + " is tomorrow!");
            message.setText(
                "Hello " + ticket.getParticipant().getFirstName() + ",\n\n" +
                "This is a reminder that you have a ticket for:\n\n" +
                "Event: " + event.getTitle() + "\n" +
                "Location: " + event.getLocation() + "\n" +
                "Date: " + event.getStartDate() + "\n\n" +
                "Don't forget your QR code!\n\n" +
                "PFEP Team"
            );
            mailSender.send(message);
        } catch (Exception e) {
            log.error("Failed to send reminder email: {}", e.getMessage());
        }
    }
}
