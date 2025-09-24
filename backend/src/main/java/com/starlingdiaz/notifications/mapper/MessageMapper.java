package com.starlingdiaz.notifications.mapper;

import com.starlingdiaz.notifications.domain.Message;
import com.starlingdiaz.notifications.dto.response.MessageResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface MessageMapper {
    
    @Mapping(source = "category.code", target = "category")
    MessageResponse toResponse(Message message);
}