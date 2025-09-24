package com.starlingdiaz.notifications.services.impl;

import com.starlingdiaz.notifications.domain.Category;
import com.starlingdiaz.notifications.domain.Message;
import com.starlingdiaz.notifications.dto.request.CreateMessageRequest;
import com.starlingdiaz.notifications.dto.response.MessageResponse;
import com.starlingdiaz.notifications.exceptions.NotFoundException;
import com.starlingdiaz.notifications.mapper.MessageMapper;
import com.starlingdiaz.notifications.repositories.CategoryRepository;
import com.starlingdiaz.notifications.repositories.MessageRepository;
import com.starlingdiaz.notifications.services.MessageService;
import com.starlingdiaz.notifications.services.NotificationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class MessageServiceImpl implements MessageService {
    
    private static final Logger logger = LoggerFactory.getLogger(MessageServiceImpl.class);
    
    private final MessageRepository messageRepository;
    private final CategoryRepository categoryRepository;
    private final NotificationService notificationService;
    private final MessageMapper messageMapper;
    
    @Autowired
    public MessageServiceImpl(MessageRepository messageRepository,
                             CategoryRepository categoryRepository,
                             NotificationService notificationService,
                             MessageMapper messageMapper) {
        this.messageRepository = messageRepository;
        this.categoryRepository = categoryRepository;
        this.notificationService = notificationService;
        this.messageMapper = messageMapper;
    }
    
    @Override
    public MessageResponse createMessage(CreateMessageRequest request) {
        logger.info("Creating message for category: {} with body length: {}", 
                   request.getCategory(), request.getBody().length());

        Category category = categoryRepository.findByCode(request.getCategory())
            .orElseThrow(() -> new NotFoundException("Category not found: " + request.getCategory()));

        Message message = new Message(category, request.getBody());
        Message savedMessage = messageRepository.save(message);
        
        logger.info("Message created with ID: {}", savedMessage.getId());

        try {
            notificationService.sendToEligibleUsers(savedMessage);
        } catch (Exception e) {
            logger.error("Error sending notifications for message {}: {}", savedMessage.getId(), e.getMessage(), e);
        }
        
        return messageMapper.toResponse(savedMessage);
    }
}