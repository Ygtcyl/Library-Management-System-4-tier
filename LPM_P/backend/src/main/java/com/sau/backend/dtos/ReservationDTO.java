package com.sau.backend.dtos;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonPropertyOrder({"date", "duration", "reserved", "id", "place", "student"})
@JsonIgnoreProperties(ignoreUnknown = true)
public class ReservationDTO {
    private LocalDateTime date;
    private Double duration;
    @JsonProperty("reserved")
    private boolean isReserved;
    private long id;

    @JsonProperty("place")
    private PlaceDTO placeDTO;
    @JsonProperty("student")
    private StudentDTO studentDTO;

    public ReservationDTO(long id, LocalDateTime date, Double duration, boolean isReserved) {
        this.id = id;
        this.date = date;
        this.duration = duration;
        this.isReserved = isReserved;
    }
}