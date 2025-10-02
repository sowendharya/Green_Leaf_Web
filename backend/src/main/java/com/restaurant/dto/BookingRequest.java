package com.restaurant.dto;

import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class BookingRequest {

    private LocalDate bookingDate;
    private LocalTime bookingTime;
    private Integer guests;
    private String notes;
}
