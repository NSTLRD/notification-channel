package com.starlingdiaz.notifications.dto.response;

import com.starlingdiaz.notifications.domain.enums.CategoryCode;
import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
public class MessageResponse {
    
    private UUID id;
    private CategoryCode category;
    private String body;
    
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", timezone = "UTC")
    private Instant createdAt;
    
    public MessageResponse(UUID id, CategoryCode category, String body, Instant createdAt) {
        this.id = id;
        this.category = category;
        this.body = body;
        this.createdAt = createdAt;
    }
}