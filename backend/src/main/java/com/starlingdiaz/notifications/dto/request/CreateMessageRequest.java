package com.starlingdiaz.notifications.dto.request;

import com.starlingdiaz.notifications.domain.enums.CategoryCode;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class CreateMessageRequest {
    
    @NotNull(message = "Category is required")
    private CategoryCode category;
    
    @NotBlank(message = "Body cannot be blank")
    @Size(max = 1000, message = "Body cannot exceed 1000 characters")
    private String body;
    
    public CreateMessageRequest(CategoryCode category, String body) {
        this.category = category;
        this.body = body;
    }
}