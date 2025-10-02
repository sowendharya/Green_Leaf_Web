package com.restaurant.repository;

import com.restaurant.model.entity.Booking;
import com.restaurant.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUser(User user);
    List<Booking> findByUserOrderByBookingDateDesc(User user);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.bookingDate = :date AND b.bookingTime = :time")
    long countByBookingDateAndTime(@Param("date") LocalDate date, @Param("time") LocalTime time);

    @Query("SELECT b FROM Booking b WHERE b.bookingDate >= :startDate ORDER BY b.bookingDate, b.bookingTime")
    List<Booking> findUpcomingBookings(@Param("startDate") LocalDate startDate);
}
