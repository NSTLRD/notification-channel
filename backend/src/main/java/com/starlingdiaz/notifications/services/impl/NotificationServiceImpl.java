package com.starlingdiaz.notifications.services.impl;

import com.starlingdiaz.notifications.domain.*;
import com.starlingdiaz.notifications.domain.Channel;
import com.starlingdiaz.notifications.domain.Message;
import com.starlingdiaz.notifications.domain.NotificationLog;
import com.starlingdiaz.notifications.domain.User;
import com.starlingdiaz.notifications.domain.enums.ChannelCode;
import com.starlingdiaz.notifications.dto.response.NotificationLogResponse;
import com.starlingdiaz.notifications.mapper.NotificationLogMapper;
import com.starlingdiaz.notifications.repositories.ChannelRepository;
import com.starlingdiaz.notifications.repositories.NotificationLogRepository;
import com.starlingdiaz.notifications.repositories.UserRepository;
import com.starlingdiaz.notifications.services.ChannelSelector;
import com.starlingdiaz.notifications.services.NotificationService;
import com.starlingdiaz.notifications.services.channels.NotificationChannel;
import com.starlingdiaz.notifications.services.channels.NotificationResult;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class NotificationServiceImpl implements NotificationService {
    
    private static final Logger logger = LoggerFactory.getLogger(NotificationServiceImpl.class);
    private static final int MAX_RETRY_ATTEMPTS = 3;
    
    private final UserRepository userRepository;
    private final ChannelRepository channelRepository;
    private final NotificationLogRepository notificationLogRepository;
    private final ChannelSelector channelSelector;
    private final NotificationLogMapper notificationLogMapper;
    
    @Autowired
    public NotificationServiceImpl(UserRepository userRepository,
                                  ChannelRepository channelRepository,
                                  NotificationLogRepository notificationLogRepository,
                                  ChannelSelector channelSelector,
                                  NotificationLogMapper notificationLogMapper) {
        this.userRepository = userRepository;
        this.channelRepository = channelRepository;
        this.notificationLogRepository = notificationLogRepository;
        this.channelSelector = channelSelector;
        this.notificationLogMapper = notificationLogMapper;
    }
    
    @Override
    public void sendToEligibleUsers(Message message) {
        logger.info("Starting notification process for message: {} in category: {}", 
                   message.getId(), message.getCategory().getCode());
        
       List<User> eligibleUsers = userRepository.findUsersWithCategoryAndChannelPreferences(message.getCategory());
       logger.info("Found {} eligible users for message {}", eligibleUsers.size(), message.getId());
       eligibleUsers.forEach(user -> sendNotificationsToUser(user, message));
        
        logger.info("Completed notification process for message: {}", message.getId());
    }
    
    private void sendNotificationsToUser(User user, Message message) {
        logger.debug("Processing notifications for user: {} ({})", user.getName(), user.getId());
        
        for (Channel preferredChannel : user.getPreferredChannels()) {
            ChannelCode channelCode = preferredChannel.getCode();
            boolean isSubscribed = user.getSubscribedCategories().stream()
                .anyMatch(category -> category.getId().equals(message.getCategory().getId()));
            
            if (!isSubscribed) {
                logger.debug("User {} is not subscribed to category {}, skipping", 
                           user.getName(), message.getCategory().getCode());
                continue;
            }
            
            sendNotificationWithRetry(user, message, preferredChannel, channelCode);
        }
    }
    
    private void sendNotificationWithRetry(User user, Message message, Channel channel, ChannelCode channelCode) {
        NotificationChannel notificationChannel = channelSelector.resolve(channelCode);
        NotificationResult result = null;
        int attempt = 1;
        
        while (attempt <= MAX_RETRY_ATTEMPTS) {
            try {
                logger.debug("Sending {} notification to user {} (attempt {})", 
                           channelCode, user.getName(), attempt);
                
                result = notificationChannel.send(user, message);
                
                if (result.isSuccess()) {
                    logger.debug("{} notification sent successfully to user {} on attempt {}", 
                               channelCode, user.getName(), attempt);
                    break;
                } else if (!notificationChannel.isRetryable() || attempt >= MAX_RETRY_ATTEMPTS) {
                    logger.warn("{} notification failed for user {} after {} attempts: {}", 
                              channelCode, user.getName(), attempt, result.getError());
                    break;
                } else {
                    logger.warn("{} notification failed for user {} on attempt {}: {}, retrying...", 
                              channelCode, user.getName(), attempt, result.getError());
                    Thread.sleep(1000L * attempt);
                    attempt++;
                }
            } catch (Exception e) {
                logger.error("Unexpected error sending {} notification to user {} on attempt {}", 
                           channelCode, user.getName(), attempt, e);
                
                if (attempt >= MAX_RETRY_ATTEMPTS) {
                    result = NotificationResult.failure("Unexpected error: " + e.getMessage(), attempt);
                    break;
                } else {
                    try {
                        Thread.sleep(1000L * attempt);
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                        result = NotificationResult.failure("Process interrupted", attempt);
                        break;
                    }
                    attempt++;
                }
            }
        }
        if (result != null) {
            NotificationLog log = new NotificationLog(
                message, user, channel, result.getStatus(),
                result.getError(), attempt, result.getLatencyMs()
            );
            notificationLogRepository.save(log);
        }
    }
    
    @Override
    @Transactional(readOnly = true)
    public Page<NotificationLogResponse> getNotificationLogs(Pageable pageable) {
        Page<NotificationLog> logs = notificationLogRepository.findAllOrderByCreatedAtDesc(pageable);
        return logs.map(notificationLogMapper::toResponse);
    }
}