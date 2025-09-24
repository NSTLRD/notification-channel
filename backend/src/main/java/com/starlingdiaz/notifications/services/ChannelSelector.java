package com.starlingdiaz.notifications.services;

import com.starlingdiaz.notifications.domain.enums.ChannelCode;
import com.starlingdiaz.notifications.services.channels.NotificationChannel;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class ChannelSelector {
    
    private final Map<String, NotificationChannel> channelMap;
    
    @Autowired
    public ChannelSelector(Map<String, NotificationChannel> channelMap) {
        this.channelMap = channelMap;
    }
    
    public NotificationChannel resolve(ChannelCode channelCode) {
        NotificationChannel channel = channelMap.get(channelCode.name());
        if (channel == null) {
            throw new IllegalArgumentException("No notification channel found for: " + channelCode);
        }
        return channel;
    }
    
    public boolean isChannelAvailable(ChannelCode channelCode) {
        return channelMap.containsKey(channelCode.name());
    }
}