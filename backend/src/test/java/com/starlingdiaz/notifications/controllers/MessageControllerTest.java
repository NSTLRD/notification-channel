package com.starlingdiaz.notifications.controllers;

import com.starlingdiaz.notifications.domain.enums.CategoryCode;
import com.starlingdiaz.notifications.dto.request.CreateMessageRequest;
import com.starlingdiaz.notifications.dto.response.MessageResponse;
import com.starlingdiaz.notifications.exceptions.NotFoundException;
import com.starlingdiaz.notifications.services.MessageService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(MessageController.class)
class MessageControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private MessageService messageService;

    @Test
    void createMessage_WithValidRequest_ShouldReturn201() throws Exception {
        // Arrange
        CreateMessageRequest request = new CreateMessageRequest(CategoryCode.SPORTS, "Test message");
        MessageResponse response = new MessageResponse(
            UUID.randomUUID(), CategoryCode.SPORTS, "Test message", Instant.now()
        );

        when(messageService.createMessage(any(CreateMessageRequest.class))).thenReturn(response);

        // Act & Assert
        mockMvc.perform(post("/messages")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(response.getId().toString()))
                .andExpect(jsonPath("$.category").value("SPORTS"))
                .andExpect(jsonPath("$.body").value("Test message"));
    }

    @Test
    void createMessage_WithEmptyBody_ShouldReturn400() throws Exception {
        // Arrange
        CreateMessageRequest request = new CreateMessageRequest(CategoryCode.SPORTS, "");

        // Act & Assert
        mockMvc.perform(post("/messages")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Validation Failed"));
    }

    @Test
    void createMessage_WithNullCategory_ShouldReturn400() throws Exception {
        // Arrange
        CreateMessageRequest request = new CreateMessageRequest(null, "Test message");

        // Act & Assert
        mockMvc.perform(post("/messages")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Validation Failed"));
    }

    @Test
    void createMessage_WithTooLongBody_ShouldReturn400() throws Exception {
        // Arrange
        String longBody = "a".repeat(1001);
        CreateMessageRequest request = new CreateMessageRequest(CategoryCode.SPORTS, longBody);

        // Act & Assert
        mockMvc.perform(post("/messages")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Validation Failed"));
    }

    @Test
    void createMessage_WithInvalidCategory_ShouldReturn404() throws Exception {
        // Arrange
        CreateMessageRequest request = new CreateMessageRequest(CategoryCode.SPORTS, "Test message");
        when(messageService.createMessage(any(CreateMessageRequest.class)))
            .thenThrow(new NotFoundException("Category not found: SPORTS"));

        // Act & Assert
        mockMvc.perform(post("/messages")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").value("Not Found"))
                .andExpect(jsonPath("$.message").value("Category not found: SPORTS"));
    }

    @Test
    void createMessage_WithMalformedJson_ShouldReturn400() throws Exception {
        // Act & Assert
        mockMvc.perform(post("/messages")
                .contentType(MediaType.APPLICATION_JSON)
                .content("invalidJson"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Malformed JSON"));
    }
}