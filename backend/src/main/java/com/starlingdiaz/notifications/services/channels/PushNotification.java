package com.starlingdiaz.notifications.services.channels;

import com.starlingdiaz.notifications.domain.Message;
import com.starlingdiaz.notifications.domain.User;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.Random;

@Component("PUSH")
public class PushNotification implements NotificationChannel {
    
    private static final Logger logger = LoggerFactory.getLogger(PushNotification.class);
    private final Random random = new Random();
    
    @Override
    public NotificationResult send(User user, Message message) {
        logger.info("Sending push notification to user: {}", user.getName());
        
        long startTime = System.currentTimeMillis();
        
        try {
          Thread.sleep(random.nextInt(20, 150));
            
            // Simulate occasional failures (8% chance)
            if (random.nextDouble() < 0.08) {
                logger.warn("Push notification delivery failed for user: {}", user.getName());
                return NotificationResult.failure("Push service unavailable", 1);
            }
            
            int latencyMs = (int) (System.currentTimeMillis() - startTime);
            logger.info("Push notification sent successfully to user {} in {}ms", user.getName(), latencyMs);
            
            return NotificationResult.success(latencyMs);
            
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            logger.error("Push notification sending interrupted for user: {}", user.getName(), e);
            return NotificationResult.failure("Push sending interrupted", 1);
        } catch (Exception e) {
            logger.error("Unexpected error sending push notification to user: {}", user.getName(), e);
            return NotificationResult.failure("Unexpected push error: " + e.getMessage(), 1);
        }
    }
    
    @Override
    public String getChannelName() {
        return "PUSH";
    }
    
    @Override
    public boolean isRetryable() {
        return true;
    }
}