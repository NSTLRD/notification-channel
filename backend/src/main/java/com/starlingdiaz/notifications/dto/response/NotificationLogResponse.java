package com.starlingdiaz.notifications.dto.response;

import com.starlingdiaz.notifications.domain.enums.ChannelCode;
import com.starlingdiaz.notifications.domain.enums.NotificationStatus;
import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
public class NotificationLogResponse {
    
    private UUID id;
    private UUID messageId;
    private UUID userId;
    private ChannelCode channel;
    private NotificationStatus status;
    private String error;
    private Integer attempts;
    private Integer latencyMs;
    
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", timezone = "UTC")
    private Instant createdAt;
    
    public NotificationLogResponse(UUID id, UUID messageId, UUID userId, ChannelCode channel, 
                                  NotificationStatus status, String error, Integer attempts, 
                                  Integer latencyMs, Instant createdAt) {
        this.id = id;
        this.messageId = messageId;
        this.userId = userId;
        this.channel = channel;
        this.status = status;
        this.error = error;
        this.attempts = attempts;
        this.latencyMs = latencyMs;
        this.createdAt = createdAt;
    }
}