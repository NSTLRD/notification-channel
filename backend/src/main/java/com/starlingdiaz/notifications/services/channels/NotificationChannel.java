package com.starlingdiaz.notifications.services.channels;

import com.starlingdiaz.notifications.domain.Message;
import com.starlingdiaz.notifications.domain.User;

public interface NotificationChannel {
    
    NotificationResult send(User user, Message message);
    
    String getChannelName();
    
    boolean isRetryable();
}