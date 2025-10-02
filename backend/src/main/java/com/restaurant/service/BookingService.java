package com.restaurant.service;

import com.restaurant.dto.BookingRequest;
import com.restaurant.model.entity.Booking;
import com.restaurant.model.entity.User;
import com.restaurant.repository.BookingRepository;
import com.restaurant.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    private static final int MAX_BOOKINGS_PER_SLOT = 5; // Maximum tables available per time slot

    public Booking createBooking(BookingRequest bookingRequest) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        // Check if the time slot is available
        long existingBookings = bookingRepository.countByBookingDateAndTime(
                bookingRequest.getBookingDate(),
                bookingRequest.getBookingTime()
        );

        if (existingBookings >= MAX_BOOKINGS_PER_SLOT) {
            throw new RuntimeException("No tables available for the selected date and time");
        }

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setBookingDate(bookingRequest.getBookingDate());
        booking.setBookingTime(bookingRequest.getBookingTime());
        booking.setGuests(bookingRequest.getGuests());
        booking.setNotes(bookingRequest.getNotes());

        return bookingRepository.save(booking);
    }

    public List<Booking> getUserBookings() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        return bookingRepository.findByUserOrderByBookingDateDesc(user);
    }

    public List<Booking> getAllUpcomingBookings() {
        return bookingRepository.findUpcomingBookings(LocalDate.now());
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
    }

    public void cancelBooking(Long id) {
        Booking booking = getBookingById(id);

        // Check if the current user owns this booking or is an admin
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        if (!booking.getUser().getId().equals(currentUser.getId()) &&
            !currentUser.getRole().equals(User.Role.ADMIN)) {
            throw new RuntimeException("You can only cancel your own bookings");
        }

        bookingRepository.delete(booking);
    }
}
