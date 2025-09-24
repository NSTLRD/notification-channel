package com.starlingdiaz.notifications.repositories;

import com.starlingdiaz.notifications.domain.Channel;
import com.starlingdiaz.notifications.domain.enums.ChannelCode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ChannelRepository extends JpaRepository<Channel, Short> {
    
    Optional<Channel> findByCode(ChannelCode code);
    
    boolean existsByCode(ChannelCode code);
}