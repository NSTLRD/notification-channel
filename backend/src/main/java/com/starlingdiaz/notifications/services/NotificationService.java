package com.starlingdiaz.notifications.services;

import com.starlingdiaz.notifications.domain.Message;
import com.starlingdiaz.notifications.dto.response.NotificationLogResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface NotificationService {
    
    void sendToEligibleUsers(Message message);
    
    Page<NotificationLogResponse> getNotificationLogs(Pageable pageable);
}