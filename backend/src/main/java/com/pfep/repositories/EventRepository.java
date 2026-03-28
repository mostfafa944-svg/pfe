package com.pfep.repositories;

import com.pfep.enums.EventStatus;
import com.pfep.models.Event;
import com.pfep.models.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {

    Page<Event> findByStatus(EventStatus status, Pageable pageable);

    Page<Event> findByOrganizer(User organizer, Pageable pageable);

    @Query("SELECT e FROM Event e WHERE e.status = :status AND " +
           "(LOWER(e.title) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(e.location) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
           "LOWER(e.category) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Event> searchPublishedEvents(@Param("status") EventStatus status,
                                      @Param("search") String search,
                                      Pageable pageable);

    long countByOrganizer(User organizer);
}
