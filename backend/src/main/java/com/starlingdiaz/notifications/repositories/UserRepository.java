package com.starlingdiaz.notifications.repositories;

import com.starlingdiaz.notifications.domain.Category;
import com.starlingdiaz.notifications.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    
    Optional<User> findByEmail(String email);
    
    boolean existsByEmail(String email);
    
    @Query("SELECT u FROM User u JOIN u.subscribedCategories c WHERE c = :category")
    List<User> findUsersSubscribedToCategory(@Param("category") Category category);
    
    @Query("SELECT DISTINCT u FROM User u " +
           "JOIN FETCH u.subscribedCategories sc " +
           "JOIN FETCH u.preferredChannels pc " +
           "WHERE sc = :category")
    List<User> findUsersWithCategoryAndChannelPreferences(@Param("category") Category category);
}