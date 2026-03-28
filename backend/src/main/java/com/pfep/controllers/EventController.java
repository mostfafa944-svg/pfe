package com.pfep.controllers;

import com.pfep.dto.EventCreateRequest;
import com.pfep.dto.EventDTO;
import com.pfep.services.EventService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
@Tag(name = "Events")
public class EventController {

    private final EventService eventService;

    @GetMapping
    @Operation(summary = "Get all published events (public)")
    public ResponseEntity<Page<EventDTO>> getPublishedEvents(
            @RequestParam(defaultValue = "") String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "9") int size) {
        PageRequest pageable = PageRequest.of(page, size, Sort.by("startDate").ascending());
        return ResponseEntity.ok(eventService.getPublishedEvents(search, pageable));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get event by ID (public)")
    public ResponseEntity<EventDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.getById(id));
    }

    @GetMapping("/my-events")
    @PreAuthorize("hasRole('ORGANIZER')")
    @Operation(summary = "Get organizer's own events (paginated)")
    public ResponseEntity<Page<EventDTO>> getMyEvents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        PageRequest pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(eventService.getMyEvents(pageable));
    }

    @PostMapping
    @PreAuthorize("hasRole('ORGANIZER')")
    @Operation(summary = "Create a new event")
    public ResponseEntity<EventDTO> create(@Valid @RequestBody EventCreateRequest request) {
        return ResponseEntity.ok(eventService.create(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER')")
    @Operation(summary = "Update an event")
    public ResponseEntity<EventDTO> update(@PathVariable Long id,
                                            @Valid @RequestBody EventCreateRequest request) {
        return ResponseEntity.ok(eventService.update(id, request));
    }

    @PatchMapping("/{id}/publish")
    @PreAuthorize("hasRole('ORGANIZER')")
    @Operation(summary = "Publish an event")
    public ResponseEntity<Void> publish(@PathVariable Long id) {
        eventService.publish(id);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/{id}/archive")
    @PreAuthorize("hasRole('ORGANIZER')")
    @Operation(summary = "Archive an event")
    public ResponseEntity<Void> archive(@PathVariable Long id) {
        eventService.archive(id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ORGANIZER', 'ADMIN')")
    @Operation(summary = "Delete an event")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        eventService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
