package com.starlingdiaz.notifications.services.impl;

import com.starlingdiaz.notifications.domain.*;
import com.starlingdiaz.notifications.domain.*;
import com.starlingdiaz.notifications.domain.enums.CategoryCode;
import com.starlingdiaz.notifications.domain.enums.ChannelCode;
import com.starlingdiaz.notifications.domain.enums.NotificationStatus;
import com.starlingdiaz.notifications.dto.response.NotificationLogResponse;
import com.starlingdiaz.notifications.mapper.NotificationLogMapper;
import com.starlingdiaz.notifications.repositories.ChannelRepository;
import com.starlingdiaz.notifications.repositories.NotificationLogRepository;
import com.starlingdiaz.notifications.repositories.UserRepository;
import com.starlingdiaz.notifications.services.ChannelSelector;
import com.starlingdiaz.notifications.services.channels.NotificationChannel;
import com.starlingdiaz.notifications.services.channels.NotificationResult;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;

import java.time.Instant;
import java.util.List;
import java.util.Set;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class NotificationServiceImplTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private ChannelRepository channelRepository;

    @Mock
    private NotificationLogRepository notificationLogRepository;

    @Mock
    private ChannelSelector channelSelector;

    @Mock
    private NotificationLogMapper notificationLogMapper;

    @Mock
    private NotificationChannel smsChannel;

    @Mock
    private NotificationChannel emailChannel;

    @InjectMocks
    private NotificationServiceImpl notificationService;

    private Category sportsCategory;
    private Message testMessage;
    private User testUser;
    private Channel smsChannelEntity;
    private Channel emailChannelEntity;

    @BeforeEach
    void setUp() {
        sportsCategory = new Category((short) 1, CategoryCode.SPORTS, "Sports");
        
        testMessage = new Message(sportsCategory, "Test sports notification");
        testMessage.setId(UUID.randomUUID());
        testMessage.setCreatedAt(Instant.now());

        smsChannelEntity = new Channel((short) 1, ChannelCode.SMS, "SMS Notifications");
        emailChannelEntity = new Channel((short) 2, ChannelCode.EMAIL, "Email Notifications");

        testUser = new User("John Doe", "john@example.com", "+1234567890");
        testUser.setId(UUID.randomUUID());
        testUser.setSubscribedCategories(Set.of(sportsCategory));
        testUser.setPreferredChannels(Set.of(smsChannelEntity, emailChannelEntity));
    }

    @Test
    void sendToEligibleUsers_WithEligibleUsers_ShouldSendNotifications() {
        // Arrange
        when(userRepository.findUsersWithCategoryAndChannelPreferences(sportsCategory))
            .thenReturn(List.of(testUser));
        when(channelSelector.resolve(ChannelCode.SMS)).thenReturn(smsChannel);
        when(channelSelector.resolve(ChannelCode.EMAIL)).thenReturn(emailChannel);
        when(smsChannel.send(testUser, testMessage)).thenReturn(NotificationResult.success(100));
        when(emailChannel.send(testUser, testMessage)).thenReturn(NotificationResult.success(150));

        // Act
        notificationService.sendToEligibleUsers(testMessage);

        // Assert
        verify(userRepository).findUsersWithCategoryAndChannelPreferences(sportsCategory);
        verify(channelSelector).resolve(ChannelCode.SMS);
        verify(channelSelector).resolve(ChannelCode.EMAIL);
        verify(smsChannel).send(testUser, testMessage);
        verify(emailChannel).send(testUser, testMessage);
        verify(notificationLogRepository, times(2)).save(any(NotificationLog.class));
    }

    @Test
    void sendToEligibleUsers_WithFailedNotification_ShouldRetryAndLog() {
        // Arrange
        when(userRepository.findUsersWithCategoryAndChannelPreferences(sportsCategory))
            .thenReturn(List.of(testUser));
        when(channelSelector.resolve(ChannelCode.SMS)).thenReturn(smsChannel);
        when(smsChannel.isRetryable()).thenReturn(true);
        when(smsChannel.send(testUser, testMessage))
            .thenReturn(NotificationResult.failure("Network error", 1))
            .thenReturn(NotificationResult.failure("Network error", 2))
            .thenReturn(NotificationResult.success(200, 3));

        // Act
        notificationService.sendToEligibleUsers(testMessage);

        // Assert
        verify(smsChannel, times(3)).send(testUser, testMessage);
        verify(notificationLogRepository).save(any(NotificationLog.class));
    }

    @Test
    void sendToEligibleUsers_WithNoEligibleUsers_ShouldNotSendAnyNotifications() {
        // Arrange
        when(userRepository.findUsersWithCategoryAndChannelPreferences(sportsCategory))
            .thenReturn(List.of());

        // Act
        notificationService.sendToEligibleUsers(testMessage);

        // Assert
        verify(userRepository).findUsersWithCategoryAndChannelPreferences(sportsCategory);
        verify(channelSelector, never()).resolve(any());
        verify(notificationLogRepository, never()).save(any());
    }

    @Test
    void getNotificationLogs_ShouldReturnMappedLogs() {
        // Arrange
        NotificationLog log = new NotificationLog(testMessage, testUser, smsChannelEntity, NotificationStatus.SENT);
        Page<NotificationLog> logPage = new PageImpl<>(List.of(log));
        NotificationLogResponse response = new NotificationLogResponse(
            log.getId(), testMessage.getId(), testUser.getId(), ChannelCode.SMS,
            NotificationStatus.SENT, null, 1, 100, Instant.now()
        );

        when(notificationLogRepository.findAllOrderByCreatedAtDesc(any(Pageable.class)))
            .thenReturn(logPage);
        when(notificationLogMapper.toResponse(log)).thenReturn(response);

        // Act
        Page<NotificationLogResponse> result = notificationService.getNotificationLogs(Pageable.unpaged());

        // Assert
        assertNotNull(result);
        assertEquals(1, result.getContent().size());
        assertEquals(response, result.getContent().get(0));
        verify(notificationLogRepository).findAllOrderByCreatedAtDesc(any(Pageable.class));
        verify(notificationLogMapper).toResponse(log);
    }
}