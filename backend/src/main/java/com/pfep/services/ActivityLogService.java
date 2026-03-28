package com.pfep.services;

import com.pfep.dto.ActivityLogDTO;
import com.pfep.models.ActivityLog;
import com.pfep.repositories.ActivityLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ActivityLogService {

    private final ActivityLogRepository activityLogRepository;

    public void log(String action, String description, String userEmail, String entityType, Long entityId) {
        ActivityLog log = ActivityLog.builder()
                .action(action)
                .description(description)
                .userEmail(userEmail)
                .entityType(entityType)
                .entityId(entityId)
                .build();
        activityLogRepository.save(log);
    }

    public Page<ActivityLogDTO> getAll(Pageable pageable) {
        return activityLogRepository.findAllByOrderByCreatedAtDesc(pageable)
                .map(this::toDTO);
    }

    private ActivityLogDTO toDTO(ActivityLog log) {
        return ActivityLogDTO.builder()
                .id(log.getId())
                .action(log.getAction())
                .description(log.getDescription())
                .userEmail(log.getUserEmail())
                .entityType(log.getEntityType())
                .entityId(log.getEntityId())
                .createdAt(log.getCreatedAt())
                .build();
    }
}
