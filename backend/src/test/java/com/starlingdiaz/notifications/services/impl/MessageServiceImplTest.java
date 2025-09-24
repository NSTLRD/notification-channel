package com.starlingdiaz.notifications.services.impl;

import com.starlingdiaz.notifications.domain.Category;
import com.starlingdiaz.notifications.domain.Message;
import com.starlingdiaz.notifications.domain.enums.CategoryCode;
import com.starlingdiaz.notifications.dto.request.CreateMessageRequest;
import com.starlingdiaz.notifications.dto.response.MessageResponse;
import com.starlingdiaz.notifications.exceptions.NotFoundException;
import com.starlingdiaz.notifications.mapper.MessageMapper;
import com.starlingdiaz.notifications.repositories.CategoryRepository;
import com.starlingdiaz.notifications.repositories.MessageRepository;
import com.starlingdiaz.notifications.services.NotificationService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class MessageServiceImplTest {

    @Mock
    private MessageRepository messageRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @Mock
    private NotificationService notificationService;

    @Mock
    private MessageMapper messageMapper;

    @InjectMocks
    private MessageServiceImpl messageService;

    private Category sportsCategory;
    private CreateMessageRequest validRequest;
    private Message savedMessage;
    private MessageResponse expectedResponse;

    @BeforeEach
    void setUp() {
        sportsCategory = new Category((short) 1, CategoryCode.SPORTS, "Sports");
        
        validRequest = new CreateMessageRequest(CategoryCode.SPORTS, "Test sports notification");
        
        savedMessage = new Message(sportsCategory, "Test sports notification");
        savedMessage.setId(UUID.randomUUID());
        savedMessage.setCreatedAt(Instant.now());
        
        expectedResponse = new MessageResponse(
            savedMessage.getId(),
            CategoryCode.SPORTS,
            "Test sports notification",
            savedMessage.getCreatedAt()
        );
    }

    @Test
    void createMessage_WithValidRequest_ShouldReturnMessageResponse() {
        // Arrange
        when(categoryRepository.findByCode(CategoryCode.SPORTS)).thenReturn(Optional.of(sportsCategory));
        when(messageRepository.save(any(Message.class))).thenReturn(savedMessage);
        when(messageMapper.toResponse(savedMessage)).thenReturn(expectedResponse);

        // Act
        MessageResponse result = messageService.createMessage(validRequest);

        // Assert
        assertNotNull(result);
        assertEquals(expectedResponse.getId(), result.getId());
        assertEquals(expectedResponse.getCategory(), result.getCategory());
        assertEquals(expectedResponse.getBody(), result.getBody());
        assertEquals(expectedResponse.getCreatedAt(), result.getCreatedAt());

        verify(categoryRepository).findByCode(CategoryCode.SPORTS);
        verify(messageRepository).save(any(Message.class));
        verify(notificationService).sendToEligibleUsers(savedMessage);
        verify(messageMapper).toResponse(savedMessage);
    }

    @Test
    void createMessage_WithInvalidCategory_ShouldThrowNotFoundException() {
        // Arrange
        when(categoryRepository.findByCode(CategoryCode.SPORTS)).thenReturn(Optional.empty());

        // Act & Assert
        NotFoundException exception = assertThrows(
            NotFoundException.class,
            () -> messageService.createMessage(validRequest)
        );

        assertEquals("Category not found: SPORTS", exception.getMessage());
        verify(categoryRepository).findByCode(CategoryCode.SPORTS);
        verify(messageRepository, never()).save(any());
        verify(notificationService, never()).sendToEligibleUsers(any());
    }

    @Test
    void createMessage_WhenNotificationServiceThrowsException_ShouldStillReturnResponse() {
        // Arrange
        when(categoryRepository.findByCode(CategoryCode.SPORTS)).thenReturn(Optional.of(sportsCategory));
        when(messageRepository.save(any(Message.class))).thenReturn(savedMessage);
        when(messageMapper.toResponse(savedMessage)).thenReturn(expectedResponse);
        doThrow(new RuntimeException("Notification service error")).when(notificationService).sendToEligibleUsers(any());

        // Act
        MessageResponse result = messageService.createMessage(validRequest);

        // Assert
        assertNotNull(result);
        assertEquals(expectedResponse.getId(), result.getId());
        verify(notificationService).sendToEligibleUsers(savedMessage);
    }
}