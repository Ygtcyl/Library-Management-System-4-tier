package com.sau.backend.service;

import com.sau.backend.exception.ErrorMessages;
import com.sau.backend.exception.ResourceAlreadyExistsException;
import com.sau.backend.exception.ResourceNotFoundException;
import com.sau.backend.model.Reservation;
import com.sau.backend.repository.PlaceRepository;
import com.sau.backend.repository.ReservationRepository;
import com.sau.backend.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReservationServiceImpl {
    private final ReservationRepository reservationRepository;
    private final StudentRepository studentRepository;
    private final PlaceRepository placeRepository;

    public ReservationServiceImpl(ReservationRepository reservationRepository, StudentRepository studentRepository, PlaceRepository placeRepository) {
        this.reservationRepository = reservationRepository;
        this.studentRepository = studentRepository;
        this.placeRepository = placeRepository;
    }

    public Reservation getReservationById(Long id) {
        return reservationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Reservation not found: " + id));
    }

    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    public Reservation createReservation(Reservation reservation) {
        if (reservationRepository.findById(reservation.getId()).isPresent()) {
            throw new ResourceAlreadyExistsException(ErrorMessages.ERROR_RESERVATION_ALREADY_EXIST + ": " + reservation.getId());
        }
        return reservationRepository.save(reservation);
    }

    public Reservation updateReservation(Long id, Reservation reservation) {
        reservationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Reservation not found: " + id));
        reservation.setId(id);
        return reservationRepository.save(reservation);
    }

    public void deleteReservation(Long id) {
        reservationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(ErrorMessages.ERROR_RESERVATION_NOT_FOUND + ": " + id));
        reservationRepository.deleteById(id);
    }
}