package com.starlingdiaz.notifications.domain;

import com.starlingdiaz.notifications.domain.enums.NotificationStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "notification_logs")
@Getter
@Setter
@NoArgsConstructor
public class NotificationLog {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "id", columnDefinition = "UUID")
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "message_id", nullable = false)
    private Message message;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "channel_id", nullable = false)
    private Channel channel;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 16)
    private NotificationStatus status;

    @Column(name = "error", columnDefinition = "TEXT")
    private String error;

    @Column(name = "attempts", nullable = false)
    private Integer attempts = 1;

    @Column(name = "latency_ms")
    private Integer latencyMs;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;


    public NotificationLog(Message message, User user, Channel channel, NotificationStatus status) {
        this.message = message;
        this.user = user;
        this.channel = channel;
        this.status = status;
    }

    public NotificationLog(Message message, User user, Channel channel, NotificationStatus status,
                           String error, Integer attempts, Integer latencyMs) {
        this.message = message;
        this.user = user;
        this.channel = channel;
        this.status = status;
        this.error = error;
        this.attempts = attempts;
        this.latencyMs = latencyMs;
    }

}