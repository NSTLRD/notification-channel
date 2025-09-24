package com.starlingdiaz.notifications.services.channels;

import com.starlingdiaz.notifications.domain.enums.NotificationStatus;

public class NotificationResult {
    
    private final NotificationStatus status;
    private final String error;
    private final Integer latencyMs;
    private final Integer attempts;
    
    public NotificationResult(NotificationStatus status, String error, Integer latencyMs, Integer attempts) {
        this.status = status;
        this.error = error;
        this.latencyMs = latencyMs;
        this.attempts = attempts;
    }
    
    public static NotificationResult success(Integer latencyMs) {
        return new NotificationResult(NotificationStatus.SENT, null, latencyMs, 1);
    }
    
    public static NotificationResult success(Integer latencyMs, Integer attempts) {
        return new NotificationResult(NotificationStatus.SENT, null, latencyMs, attempts);
    }
    
    public static NotificationResult failure(String error, Integer attempts) {
        return new NotificationResult(NotificationStatus.FAILED, error, null, attempts);
    }
    
    public static NotificationResult queued() {
        return new NotificationResult(NotificationStatus.QUEUED, null, null, 1);
    }

    public NotificationStatus getStatus() {
        return status;
    }
    
    public String getError() {
        return error;
    }
    
    public Integer getLatencyMs() {
        return latencyMs;
    }
    
    public Integer getAttempts() {
        return attempts;
    }
    
    public boolean isSuccess() {
        return status == NotificationStatus.SENT;
    }
    
    public boolean isFailure() {
        return status == NotificationStatus.FAILED;
    }
    
    public boolean isQueued() {
        return status == NotificationStatus.QUEUED;
    }
}