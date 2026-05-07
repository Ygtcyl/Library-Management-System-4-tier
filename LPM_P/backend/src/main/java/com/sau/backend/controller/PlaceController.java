package com.sau.backend.controller;

import com.sau.backend.model.Place;
import com.sau.backend.repository.PlaceRepository;
import net.sf.jasperreports.engine.*;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.util.ResourceUtils;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/place")
public class PlaceController {
    @Autowired
    private PlaceRepository placeRepository;

    @GetMapping({"/place-pdf", "/student-pdf"})
    public ResponseEntity<String> placePdf() {
        try {
            List<Place> list = placeRepository.findAll();
            String path = "C:/Users/merto/OneDrive/Masaüstü";
            JRBeanCollectionDataSource dataSource = new JRBeanCollectionDataSource(list);
            File file = ResourceUtils.getFile("classpath:plc.jrxml");
            JasperReport jasperReport = JasperCompileManager.compileReport(file.getAbsolutePath());
            JasperPrint jasperPrint = JasperFillManager.fillReport(jasperReport, null, dataSource);
            JasperExportManager.exportReportToPdfFile(jasperPrint, path + "/place_raporu.pdf");
            return ResponseEntity.ok("PDF olusturuldu: " + path + "/place_raporu.pdf");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("PDF olusturma hatasi: " + e.getMessage());
        }
    }

    @GetMapping(value = "", produces = "application/json")
    public ResponseEntity<List<Place>> getPlaces() {
        List<Place> places = placeRepository.findAll();
        return new ResponseEntity<>(places, HttpStatus.OK);
    }

    @GetMapping(value = "/get/{id}", produces = "application/json")
    public ResponseEntity<Place> getPlace(@PathVariable Long id) {
        if (id == null || id == 0) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Place place = placeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Place not found with id: " + id));

        return new ResponseEntity<>(place, HttpStatus.OK);
    }

    @PostMapping(value = "/add", consumes = "application/json", produces = "application/json")
    public ResponseEntity<Place> addPlace(@RequestBody Place place) {
        return new ResponseEntity<>(placeRepository.save(place), HttpStatus.CREATED);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Place> updatePlace(@PathVariable Long id, @RequestBody Place place) {

        if (id == null || id == 0 || place == null) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Place p = placeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Place not found with id: " + id));

        p.setId(id);
        p.setBuilding(place.getBuilding());
        p.setFloor(place.getFloor());
        p.setRoom(place.getRoom());
        p.setSeat(place.getSeat());


        Place updatedPlace = placeRepository.save(p);
        return new ResponseEntity<>(updatedPlace, HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Place> deletePlace(@PathVariable Long id) {
        if (id == null || id == 0) {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
        Place p = placeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Place not found with id: " + id));
        placeRepository.deleteById(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }
}