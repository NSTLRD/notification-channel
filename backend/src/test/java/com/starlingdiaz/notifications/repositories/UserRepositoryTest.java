package com.starlingdiaz.notifications.repositories;

import com.starlingdiaz.notifications.domain.Category;
import com.starlingdiaz.notifications.domain.Channel;
import com.starlingdiaz.notifications.domain.User;
import com.starlingdiaz.notifications.domain.enums.CategoryCode;
import com.starlingdiaz.notifications.domain.enums.ChannelCode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.context.ActiveProfiles;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.util.List;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@Testcontainers
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@ActiveProfiles("test")
class UserRepositoryTest {

    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16")
            .withDatabaseName("testdb")
            .withUsername("test")
            .withPassword("test");

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private UserRepository userRepository;

    private Category sportsCategory;
    private Category financeCategory;
    private Channel smsChannel;
    private Channel emailChannel;
    private User user1;
    private User user2;

    @BeforeEach
    void setUp() {
        // Create categories
        sportsCategory = new Category((short) 1, CategoryCode.SPORTS, "Sports");
        financeCategory = new Category((short) 2, CategoryCode.FINANCE, "Finance");
        entityManager.persistAndFlush(sportsCategory);
        entityManager.persistAndFlush(financeCategory);

        // Create channels
        smsChannel = new Channel((short) 1, ChannelCode.SMS, "SMS");
        emailChannel = new Channel((short) 2, ChannelCode.EMAIL, "Email");
        entityManager.persistAndFlush(smsChannel);
        entityManager.persistAndFlush(emailChannel);

        // Create users
        user1 = new User("John Doe", "john@example.com", "+1234567890");
        user1.setSubscribedCategories(Set.of(sportsCategory));
        user1.setPreferredChannels(Set.of(smsChannel, emailChannel));
        
        user2 = new User("Jane Smith", "jane@example.com", "+9876543210");
        user2.setSubscribedCategories(Set.of(financeCategory));
        user2.setPreferredChannels(Set.of(emailChannel));

        entityManager.persistAndFlush(user1);
        entityManager.persistAndFlush(user2);
        entityManager.clear();
    }

    @Test
    void findByEmail_WithExistingEmail_ShouldReturnUser() {
        // Act
        var result = userRepository.findByEmail("john@example.com");

        // Assert
        assertTrue(result.isPresent());
        assertEquals("John Doe", result.get().getName());
        assertEquals("john@example.com", result.get().getEmail());
    }

    @Test
    void findByEmail_WithNonExistingEmail_ShouldReturnEmpty() {
        // Act
        var result = userRepository.findByEmail("nonexistent@example.com");

        // Assert
        assertFalse(result.isPresent());
    }

    @Test
    void existsByEmail_WithExistingEmail_ShouldReturnTrue() {
        // Act
        boolean exists = userRepository.existsByEmail("john@example.com");

        // Assert
        assertTrue(exists);
    }

    @Test
    void existsByEmail_WithNonExistingEmail_ShouldReturnFalse() {
        // Act
        boolean exists = userRepository.existsByEmail("nonexistent@example.com");

        // Assert
        assertFalse(exists);
    }

    @Test
    void findUsersSubscribedToCategory_ShouldReturnCorrectUsers() {
        // Act
        List<User> sportsUsers = userRepository.findUsersSubscribedToCategory(sportsCategory);
        List<User> financeUsers = userRepository.findUsersSubscribedToCategory(financeCategory);

        // Assert
        assertEquals(1, sportsUsers.size());
        assertEquals("John Doe", sportsUsers.get(0).getName());

        assertEquals(1, financeUsers.size());
        assertEquals("Jane Smith", financeUsers.get(0).getName());
    }

    @Test
    void findUsersWithCategoryAndChannelPreferences_ShouldReturnUsersWithBothPreferences() {
        // Act
        List<User> users = userRepository.findUsersWithCategoryAndChannelPreferences(sportsCategory);

        // Assert
        assertEquals(1, users.size());
        assertEquals("John Doe", users.get(0).getName());
        assertFalse(users.get(0).getSubscribedCategories().isEmpty());
        assertFalse(users.get(0).getPreferredChannels().isEmpty());
    }
}