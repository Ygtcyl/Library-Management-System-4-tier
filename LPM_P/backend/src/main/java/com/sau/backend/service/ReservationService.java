package com.sau.backend.service;

import com.sau.backend.dtos.ReservationDTO;
import com.sau.backend.model.Reservation;
import com.sau.backend.repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ReservationService {
    @Autowired
    private ReservationRepository reservationRepository;

    public List<ReservationDTO> getReservationsWithJoins() {
        try {
            List<Reservation> reservations = reservationRepository.findAll();
            List<ReservationDTO> list = new ArrayList<>();

            for (Reservation reservation : reservations) {
                ReservationDTO rdto = reservation.viewAsReservationDTO();
                list.add(rdto);
            }

            return list;
        } catch (Exception e) {
            e.printStackTrace();
            return new ArrayList<>();
        }
    }

}


