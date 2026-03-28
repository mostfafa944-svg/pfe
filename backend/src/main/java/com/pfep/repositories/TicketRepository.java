package com.pfep.repositories;

import com.pfep.enums.TicketStatus;
import com.pfep.models.Event;
import com.pfep.models.Ticket;
import com.pfep.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {

    List<Ticket> findByParticipant(User participant);

    List<Ticket> findByEvent(Event event);

    Optional<Ticket> findByQrCode(String qrCode);

    boolean existsByParticipantAndEventAndStatusNot(User participant, Event event, TicketStatus status);

    long countByEventAndStatus(Event event, TicketStatus status);

    long countByStatus(TicketStatus status);
}
