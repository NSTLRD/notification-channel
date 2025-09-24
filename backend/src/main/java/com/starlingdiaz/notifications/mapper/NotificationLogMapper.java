package com.starlingdiaz.notifications.mapper;

import com.starlingdiaz.notifications.domain.NotificationLog;
import com.starlingdiaz.notifications.dto.response.NotificationLogResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface NotificationLogMapper {
    
    @Mapping(source = "message.id", target = "messageId")
    @Mapping(source = "user.id", target = "userId")
    @Mapping(source = "channel.code", target = "channel")
    NotificationLogResponse toResponse(NotificationLog notificationLog);
}