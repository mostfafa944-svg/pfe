package com.pfep.services;

import com.pfep.dto.EventCreateRequest;
import com.pfep.dto.EventDTO;
import com.pfep.enums.EventStatus;
import com.pfep.enums.TicketStatus;
import com.pfep.models.Event;
import com.pfep.models.User;
import com.pfep.repositories.EventRepository;
import com.pfep.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Service
@Transactional
@RequiredArgsConstructor
public class EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final ActivityLogService activityLogService;

    @Transactional(readOnly = true)
    public Page<EventDTO> getPublishedEvents(String search, Pageable pageable) {
        if (search != null && !search.isBlank()) {
            return eventRepository.searchPublishedEvents(EventStatus.PUBLISHED, search, pageable)
                    .map(this::toDTO);
        }
        return eventRepository.findByStatus(EventStatus.PUBLISHED, pageable).map(this::toDTO);
    }

    @Transactional(readOnly = true)
    public EventDTO getById(Long id) {
        Event event = findEventById(id);
        return toDTO(event);
    }

    @Transactional(readOnly = true)
    public Page<EventDTO> getMyEvents(Pageable pageable) {
        User organizer = getCurrentUser();
        return eventRepository.findByOrganizer(organizer, pageable).map(this::toDTO);
    }

    public EventDTO create(EventCreateRequest request) {
        User organizer = getCurrentUser();
        Event event = Event.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .location(request.getLocation())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .capacity(request.getCapacity())
                .category(request.getCategory())
                .imageUrl(request.getImageUrl())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .organizer(organizer)
                .build();

        eventRepository.save(event);
        activityLogService.log("CREATE_EVENT", "Event created: " + event.getTitle(),
                organizer.getEmail(), "EVENT", event.getId());
        return toDTO(event);
    }

    public EventDTO update(Long id, EventCreateRequest request) {
        Event event = findEventById(id);
        checkOwnership(event);

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setLocation(request.getLocation());
        event.setStartDate(request.getStartDate());
        event.setEndDate(request.getEndDate());
        event.setCapacity(request.getCapacity());
        event.setCategory(request.getCategory());
        event.setImageUrl(request.getImageUrl());
        event.setLatitude(request.getLatitude());
        event.setLongitude(request.getLongitude());

        eventRepository.save(event);
        activityLogService.log("UPDATE_EVENT", "Event updated: " + event.getTitle(),
                getCurrentUser().getEmail(), "EVENT", event.getId());
        return toDTO(event);
    }

    public void publish(Long id) {
        Event event = findEventById(id);
        checkOwnership(event);
        event.setStatus(EventStatus.PUBLISHED);
        eventRepository.save(event);
        activityLogService.log("PUBLISH_EVENT", "Event published: " + event.getTitle(),
                getCurrentUser().getEmail(), "EVENT", id);
    }

    public void archive(Long id) {
        Event event = findEventById(id);
        checkOwnership(event);
        event.setStatus(EventStatus.ARCHIVED);
        eventRepository.save(event);
        activityLogService.log("ARCHIVE_EVENT", "Event archived: " + event.getTitle(),
                getCurrentUser().getEmail(), "EVENT", id);
    }

    public void delete(Long id) {
        Event event = findEventById(id);
        String email = getCurrentUser().getEmail();
        eventRepository.delete(event);
        activityLogService.log("DELETE_EVENT", "Event deleted: " + event.getTitle(),
                email, "EVENT", id);
    }

    public EventDTO toDTO(Event event) {
        int registered = event.getTickets() != null
                ? (int) event.getTickets().stream()
                        .filter(t -> t.getStatus() != TicketStatus.CANCELLED)
                        .count()
                : 0;
        int attended = event.getTickets() != null
                ? (int) event.getTickets().stream()
                        .filter(t -> t.getStatus() == TicketStatus.USED)
                        .count()
                : 0;

        return EventDTO.builder()
                .id(event.getId())
                .title(event.getTitle())
                .description(event.getDescription())
                .location(event.getLocation())
                .startDate(event.getStartDate())
                .endDate(event.getEndDate())
                .capacity(event.getCapacity())
                .availableSeats(event.getAvailableSeats())
                .registeredCount(registered)
                .attendedCount(attended)
                .category(event.getCategory())
                .imageUrl(event.getImageUrl())
                .status(event.getStatus())
                .organizerId(event.getOrganizer().getId())
                .organizerName(event.getOrganizer().getFirstName() + " " + event.getOrganizer().getLastName())
                .createdAt(event.getCreatedAt())
                .latitude(event.getLatitude())
                .longitude(event.getLongitude())
                .build();
    }

    private Event findEventById(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found"));
    }

    private void checkOwnership(Event event) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        if (!event.getOrganizer().getEmail().equals(email)) {
            throw new RuntimeException("Access denied: you don't own this event");
        }
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
