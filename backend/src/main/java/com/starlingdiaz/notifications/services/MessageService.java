package com.starlingdiaz.notifications.services;

import com.starlingdiaz.notifications.dto.request.CreateMessageRequest;
import com.starlingdiaz.notifications.dto.response.MessageResponse;

public interface MessageService {
    
    MessageResponse createMessage(CreateMessageRequest request);
}