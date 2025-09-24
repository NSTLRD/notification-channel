package com.starlingdiaz.notifications.repositories;

import com.starlingdiaz.notifications.domain.Category;
import com.starlingdiaz.notifications.domain.enums.CategoryCode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Short> {
    
    Optional<Category> findByCode(CategoryCode code);
    
    boolean existsByCode(CategoryCode code);
}