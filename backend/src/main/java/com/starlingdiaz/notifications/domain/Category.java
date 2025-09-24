package com.starlingdiaz.notifications.domain;

import com.starlingdiaz.notifications.domain.enums.CategoryCode;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.Set;

@Entity
@Table(name = "categories")
@Getter
@Setter
@NoArgsConstructor
public class Category {
    
    @Id
    @Column(name = "id")
    private Short id;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "code", nullable = false, unique = true, length = 32)
    private CategoryCode code;
    
    @Column(name = "name", nullable = false, length = 64)
    private String name;
    
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;
    
    @ManyToMany(mappedBy = "subscribedCategories")
    private Set<User> subscribers;
    
    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Set<Message> messages;
    
    public Category(Short id, CategoryCode code, String name) {
        this.id = id;
        this.code = code;
        this.name = name;
    }
}