package com.starlingdiaz.notifications.controllers;

import com.starlingdiaz.notifications.dto.request.CreateMessageRequest;
import com.starlingdiaz.notifications.dto.response.MessageResponse;
import com.starlingdiaz.notifications.services.MessageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/messages")
@Validated
@Tag(name = "Messages", description = "Message creation and notification triggering")
public class MessageController {
    
    private static final Logger logger = LoggerFactory.getLogger(MessageController.class);
    
    private final MessageService messageService;
    
    @Autowired
    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }
    
    @PostMapping
    @Operation(
        summary = "Create a new message",
        description = "Creates a new message and triggers notifications to eligible users"
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Message created successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid request body"),
        @ApiResponse(responseCode = "404", description = "Category not found")
    })
    public ResponseEntity<MessageResponse> createMessage(@Valid @RequestBody CreateMessageRequest request) {
        logger.info("Received request to create message for category: {}", request.getCategory());
        
        MessageResponse response = messageService.createMessage(request);
        
        logger.info("Message created with ID: {}", response.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}