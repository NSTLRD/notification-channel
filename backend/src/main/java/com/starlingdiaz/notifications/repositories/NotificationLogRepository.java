package com.starlingdiaz.notifications.repositories;

import com.starlingdiaz.notifications.domain.NotificationLog;
import com.starlingdiaz.notifications.domain.enums.NotificationStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface NotificationLogRepository extends JpaRepository<NotificationLog, UUID> {
    
    @Query("SELECT nl FROM NotificationLog nl ORDER BY nl.createdAt DESC")
    Page<NotificationLog> findAllOrderByCreatedAtDesc(Pageable pageable);
    
    @Query("SELECT nl FROM NotificationLog nl WHERE nl.status = :status ORDER BY nl.createdAt DESC")
    Page<NotificationLog> findByStatusOrderByCreatedAtDesc(@Param("status") NotificationStatus status, 
                                                          Pageable pageable);
    
    @Query("SELECT nl FROM NotificationLog nl WHERE nl.message.id = :messageId ORDER BY nl.createdAt DESC")
    Page<NotificationLog> findByMessageIdOrderByCreatedAtDesc(@Param("messageId") UUID messageId, 
                                                             Pageable pageable);
    
    @Query("SELECT nl FROM NotificationLog nl WHERE nl.user.id = :userId ORDER BY nl.createdAt DESC")
    Page<NotificationLog> findByUserIdOrderByCreatedAtDesc(@Param("userId") UUID userId, 
                                                          Pageable pageable);
}