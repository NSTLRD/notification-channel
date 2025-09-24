package com.starlingdiaz.notifications.controllers;

import com.starlingdiaz.notifications.dto.response.NotificationLogResponse;
import com.starlingdiaz.notifications.services.NotificationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/notifications")
@Tag(name = "Notifications", description = "Notification log management")
public class NotificationController {
    
    private static final Logger logger = LoggerFactory.getLogger(NotificationController.class);
    
    private final NotificationService notificationService;
    
    @Autowired
    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }
    
    @GetMapping("/logs")
    @Operation(
        summary = "Get notification logs",
        description = "Retrieves paginated notification logs ordered by creation date (descending)"
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Notification logs retrieved successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid pagination parameters")
    })
    public ResponseEntity<Page<NotificationLogResponse>> getNotificationLogs(
            @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "50") int size) {
        
        logger.info("Retrieving notification logs - page: {}, size: {}", page, size);
        
        // Validate pagination parameters
        if (page < 0) {
            throw new IllegalArgumentException("Page number cannot be negative");
        }
        if (size <= 0 || size > 100) {
            throw new IllegalArgumentException("Page size must be between 1 and 100");
        }
        
        Pageable pageable = PageRequest.of(page, size);
        Page<NotificationLogResponse> logs = notificationService.getNotificationLogs(pageable);
        
        logger.info("Retrieved {} notification logs", logs.getNumberOfElements());
        return ResponseEntity.ok(logs);
    }
}