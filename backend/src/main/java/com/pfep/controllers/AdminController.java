package com.pfep.controllers;

import com.pfep.dto.ActivityLogDTO;
import com.pfep.dto.AnalyticsDTO;
import com.pfep.dto.StatsDTO;
import com.pfep.services.ActivityLogService;
import com.pfep.services.AdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin")
public class AdminController {

    private final AdminService adminService;
    private final ActivityLogService activityLogService;

    @GetMapping("/stats")
    @Operation(summary = "Get global platform statistics")
    public ResponseEntity<StatsDTO> getStats() {
        return ResponseEntity.ok(adminService.getStats());
    }

    @GetMapping("/analytics/{eventId}")
    @Operation(summary = "Get analytics for a specific event")
    public ResponseEntity<AnalyticsDTO> getEventAnalytics(@PathVariable Long eventId) {
        return ResponseEntity.ok(adminService.getEventAnalytics(eventId));
    }

    @GetMapping("/activity")
    @Operation(summary = "Get activity logs")
    public ResponseEntity<Page<ActivityLogDTO>> getActivity(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(activityLogService.getAll(PageRequest.of(page, size)));
    }
}
