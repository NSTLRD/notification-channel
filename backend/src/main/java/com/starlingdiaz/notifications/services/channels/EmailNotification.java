package com.starlingdiaz.notifications.services.channels;

import com.starlingdiaz.notifications.domain.Message;
import com.starlingdiaz.notifications.domain.User;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.Random;

@Component("EMAIL")
public class EmailNotification implements NotificationChannel {
    
    private static final Logger logger = LoggerFactory.getLogger(EmailNotification.class);
    private final Random random = new Random();
    
    @Override
    public NotificationResult send(User user, Message message) {
        logger.info("Sending email notification to user: {} (email: {})", user.getName(), user.getEmail());
        
        long startTime = System.currentTimeMillis();
        
        try {
          Thread.sleep(random.nextInt(50, 200));
            
            // Simulate occasional failures (5% chance)
            if (random.nextDouble() < 0.05) {
                logger.warn("Email delivery failed for user: {}", user.getName());
                return NotificationResult.failure("SMTP server unavailable", 1);
            }
            
            // Simulate successful email delivery
            int latencyMs = (int) (System.currentTimeMillis() - startTime);
            logger.info("Email sent successfully to {} in {}ms", user.getEmail(), latencyMs);
            
            return NotificationResult.success(latencyMs);
            
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            logger.error("Email sending interrupted for user: {}", user.getName(), e);
            return NotificationResult.failure("Email sending interrupted", 1);
        } catch (Exception e) {
            logger.error("Unexpected error sending email to user: {}", user.getName(), e);
            return NotificationResult.failure("Unexpected email error: " + e.getMessage(), 1);
        }
    }
    
    @Override
    public String getChannelName() {
        return "EMAIL";
    }
    
    @Override
    public boolean isRetryable() {
        return true;
    }
}