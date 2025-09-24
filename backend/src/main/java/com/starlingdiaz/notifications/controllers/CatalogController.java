package com.starlingdiaz.notifications.controllers;

import com.starlingdiaz.notifications.domain.enums.CategoryCode;
import com.starlingdiaz.notifications.domain.enums.ChannelCode;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/catalogs")
@Tag(name = "Catalogs", description = "System catalog endpoints")
public class CatalogController {
    
    private static final Logger logger = LoggerFactory.getLogger(CatalogController.class);
    
    @GetMapping("/categories")
    @Operation(
        summary = "Get available categories",
        description = "Returns a list of all available message categories"
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Categories retrieved successfully")
    })
    public ResponseEntity<List<String>> getCategories() {
        logger.debug("Retrieving available categories");
        
        List<String> categories = Arrays.stream(CategoryCode.values())
            .map(Enum::name)
            .toList();
        
        return ResponseEntity.ok(categories);
    }
    
    @GetMapping("/channels")
    @Operation(
        summary = "Get available channels",
        description = "Returns a list of all available notification channels"
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Channels retrieved successfully")
    })
    public ResponseEntity<List<String>> getChannels() {
        logger.debug("Retrieving available channels");
        
        List<String> channels = Arrays.stream(ChannelCode.values())
            .map(Enum::name)
            .toList();
        
        return ResponseEntity.ok(channels);
    }
}