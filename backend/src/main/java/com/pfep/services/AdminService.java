package com.pfep.services;

import com.pfep.dto.AnalyticsDTO;
import com.pfep.dto.StatsDTO;
import com.pfep.enums.TicketStatus;
import com.pfep.models.Event;
import com.pfep.repositories.EventRepository;
import com.pfep.repositories.TicketRepository;
import com.pfep.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final EventRepository eventRepository;
    private final TicketRepository ticketRepository;

    public StatsDTO getStats() {
        long totalUsers = userRepository.count();
        long totalEvents = eventRepository.count();
        long totalTickets = ticketRepository.count();
        long usedTickets = ticketRepository.countByStatus(TicketStatus.USED);
        double attendanceRate = totalTickets > 0 ? (double) usedTickets / totalTickets * 100 : 0;

        return StatsDTO.builder()
                .totalUsers(totalUsers)
                .totalEvents(totalEvents)
                .totalTickets(totalTickets)
                .usedTickets(usedTickets)
                .attendanceRate(Math.round(attendanceRate * 10.0) / 10.0)
                .build();
    }

    public AnalyticsDTO getEventAnalytics(Long eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        long reserved = ticketRepository.countByEventAndStatus(event, TicketStatus.RESERVED);
        long used = ticketRepository.countByEventAndStatus(event, TicketStatus.USED);
        long cancelled = ticketRepository.countByEventAndStatus(event, TicketStatus.CANCELLED);
        long totalSold = reserved + used;

        double attendanceRate = totalSold > 0 ? (double) used / totalSold * 100 : 0;
        double occupancyRate = event.getCapacity() > 0 ? (double) totalSold / event.getCapacity() * 100 : 0;

        return AnalyticsDTO.builder()
                .eventId(event.getId())
                .eventTitle(event.getTitle())
                .capacity(event.getCapacity())
                .registered(totalSold)
                .attended(used)
                .cancelled(cancelled)
                .attendanceRate(Math.round(attendanceRate * 10.0) / 10.0)
                .occupancyRate(Math.round(occupancyRate * 10.0) / 10.0)
                .build();
    }
}
