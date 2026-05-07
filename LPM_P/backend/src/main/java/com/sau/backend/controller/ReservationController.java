package com.sau.backend.controller;

import com.sau.backend.dtos.ReservationDTO;
import com.sau.backend.model.Place;
import com.sau.backend.model.Reservation;
import com.sau.backend.model.Student;
import com.sau.backend.repository.PlaceRepository;
import com.sau.backend.repository.ReservationRepository;
import com.sau.backend.repository.StudentRepository;
import com.sau.backend.service.ReservationService;
import net.sf.jasperreports.engine.*;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.util.ResourceUtils;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/reservation")
public class ReservationController {
    @Autowired
    private ReservationRepository reservationRepository;
    @Autowired
    private StudentRepository studentRepository;
    @Autowired
    private PlaceRepository placeRepository;
    @Autowired
    private ReservationService reservationService;


    @GetMapping("/reservation-pdf")
    public ResponseEntity<String> rsvPdf() {
        try {
            List<Reservation> list = reservationRepository.findAll();
            String path = "C:/Users/merto/OneDrive/Masaüstü";
            JRBeanCollectionDataSource dataSource = new JRBeanCollectionDataSource(list);
            File file = ResourceUtils.getFile("classpath:rsv.jrxml");
            JasperReport jasperReport = JasperCompileManager.compileReport(file.getAbsolutePath());
            JasperPrint jasperPrint = JasperFillManager.fillReport(jasperReport, null, dataSource);
            JasperExportManager.exportReportToPdfFile(jasperPrint, path + "/reservation_raporu.pdf");
            return ResponseEntity.ok("PDF olusturuldu: " + path + "/reservation_raporu.pdf");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("PDF olusturma hatasi: " + e.getMessage());
        }
    }

    @GetMapping(value = "", produces = "application/json")
    public ResponseEntity<List<Reservation>> getReservations() {
        List<Reservation> reservations = reservationRepository.findAll();
        return new ResponseEntity<>(reservations, HttpStatus.OK);
    }

    @GetMapping(value = "/join", produces = "application/json")
    public ResponseEntity<List<ReservationDTO>> getReservationJoins() {
        List<ReservationDTO> reservations = reservationService.getReservationsWithJoins();
        return new ResponseEntity<>(reservations, HttpStatus.OK);
    }

    @GetMapping(value = "/get/{id}", produces = "application/json")
    public ResponseEntity<ReservationDTO> getReservation(@PathVariable Long id) {
        if (id == null || id == 0) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reservation not found with id: " + id));
        ReservationDTO reservationDTO = reservation.viewAsReservationDTO();
        return new ResponseEntity<>(reservationDTO, HttpStatus.OK);
    }

    @PostMapping(value = "/add", consumes = "application/json", produces = "application/json")
    public ResponseEntity<ReservationDTO> addReservation(@RequestBody Map<String, Object> reservationData) {
        try {
            Reservation reservation = new Reservation();

            // studentId alanından Student object'i al
            Object studentObj = reservationData.get("studentId");
            if (studentObj == null) {
                // Alternatif: nested student object'ten id al
                Map<String, Object> student = (Map<String, Object>) reservationData.get("student");
                if (student != null && student.get("id") != null) {
                    studentObj = student.get("id");
                }
            }

            if (studentObj != null) {
                Long studentId = Long.parseLong(studentObj.toString());
                Student student = studentRepository.findById(studentId)
                        .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));
                reservation.setStudent(student);
            }

            // placeId alanından Place object'i al
            Object placeObj = reservationData.get("placeId");
            if (placeObj == null) {
                // Alternatif: nested place object'ten id al
                Map<String, Object> place = (Map<String, Object>) reservationData.get("place");
                if (place != null && place.get("id") != null) {
                    placeObj = place.get("id");
                }
            }

            if (placeObj != null) {
                Long placeId = Long.parseLong(placeObj.toString());
                Place place = placeRepository.findById(placeId)
                        .orElseThrow(() -> new RuntimeException("Place not found with id: " + placeId));
                reservation.setPlace(place);
            }

            // Diğer alanları set et
            if (reservationData.get("date") != null) {
                reservation.setDate(java.time.LocalDateTime.parse(reservationData.get("date").toString()));
            }
            if (reservationData.get("duration") != null) {
                reservation.setDuration(Double.parseDouble(reservationData.get("duration").toString()));
            }

            Object isReservedObj = reservationData.get("isReserved");
            if (isReservedObj != null) {
                reservation.setReserved(Boolean.parseBoolean(isReservedObj.toString()));
            } else {
                reservation.setReserved(false);
            }

            Reservation savedReservation = reservationRepository.save(reservation);
            return new ResponseEntity<>(savedReservation.viewAsReservationDTO(), HttpStatus.CREATED);
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    @PatchMapping("/patch/{id}")
    public ResponseEntity<ReservationDTO> patchReservation(@PathVariable Long id, @RequestBody Map<String, Object> updates) {
        if (id == null || id == 0 || updates == null) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reservation not found with id: " + id));
        if (updates.containsKey("placeId")) {
            Long placeId = Long.parseLong(updates.get("placeId").toString());
            Place place = placeRepository.findById(placeId)
                    .orElseThrow(() -> new RuntimeException("Place not found with id: " + placeId));
            reservation.setPlace(place);
        }
        if (updates.containsKey("date")) {
            reservation.setDate(java.time.LocalDateTime.parse(updates.get("date").toString()));
        }
        if (updates.containsKey("duration")) {
            reservation.setDuration(Double.parseDouble(updates.get("duration").toString()));
        }
        if (updates.containsKey("isReserved")) {
            reservation.setReserved(Boolean.parseBoolean(updates.get("isReserved").toString()));
        }
        Reservation updatedReservation = reservationRepository.save(reservation);
        return new ResponseEntity<>(updatedReservation.viewAsReservationDTO(), HttpStatus.OK);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<ReservationDTO> updateReservation(@PathVariable Long id, @RequestBody ReservationDTO reservationDTO) {

        if (id == null || id == 0 || reservationDTO == null) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Reservation r = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reservation not found with id: " + id));

        r.setId(id);
        r.setDate(reservationDTO.getDate());
        r.setDuration(reservationDTO.getDuration());
        r.setReserved(reservationDTO.isReserved());

        Reservation updatedReservation = reservationRepository.save(r);
        return new ResponseEntity<>(updatedReservation.viewAsReservationDTO(), HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Reservation> deleteReservation(@PathVariable Long id) {
        if (id == null || id == 0) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Reservation r = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
        reservationRepository.deleteById(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }
}
