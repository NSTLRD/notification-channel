package com.starlingdiaz.notifications.services.channels;

import com.starlingdiaz.notifications.domain.Message;
import com.starlingdiaz.notifications.domain.User;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.Random;

@Component("SMS")
public class SmsNotification implements NotificationChannel {
    
    private static final Logger logger = LoggerFactory.getLogger(SmsNotification.class);
    private final Random random = new Random();
    
    @Override
    public NotificationResult send(User user, Message message) {
        logger.info("Sending SMS notification to user: {} (phone: {})", user.getName(), user.getPhone());
        
        long startTime = System.currentTimeMillis();
        
        try {
            // Simulate network latency
            Thread.sleep(random.nextInt(100, 300));
            
           if (random.nextDouble() < 0.1) {
                logger.warn("SMS delivery failed for user: {}", user.getName());
                return NotificationResult.failure("SMS gateway timeout", 1);
            }
            
            // Simulate successful SMS delivery
            int latencyMs = (int) (System.currentTimeMillis() - startTime);
            logger.info("SMS sent successfully to {} in {}ms", user.getPhone(), latencyMs);
            
            return NotificationResult.success(latencyMs);
            
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            logger.error("SMS sending interrupted for user: {}", user.getName(), e);
            return NotificationResult.failure("SMS sending interrupted", 1);
        } catch (Exception e) {
            logger.error("Unexpected error sending SMS to user: {}", user.getName(), e);
            return NotificationResult.failure("Unexpected SMS error: " + e.getMessage(), 1);
        }
    }
    
    @Override
    public String getChannelName() {
        return "SMS";
    }
    
    @Override
    public boolean isRetryable() {
        return true;
    }
}