package com.pfep.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class EventCreateRequest {

    @NotBlank
    private String title;

    private String description;

    @NotBlank
    private String location;

    @NotNull
    private LocalDateTime startDate;

    private LocalDateTime endDate;

    @Min(1)
    private int capacity;

    private String category;

    private String imageUrl;

    private Double latitude;

    private Double longitude;
}
