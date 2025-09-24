package com.starlingdiaz.notifications.repositories;

import com.starlingdiaz.notifications.domain.Message;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface MessageRepository extends JpaRepository<Message, UUID> {
    
    @Query("SELECT m FROM Message m ORDER BY m.createdAt DESC")
    Page<Message> findAllOrderByCreatedAtDesc(Pageable pageable);
}