package com.sau.backend.service;

import com.sau.backend.dtos.PlaceDTO;
import com.sau.backend.model.Place;

import java.util.List;

public interface PlaceService {
    public List<PlaceDTO> getAllPlaces();

    public PlaceDTO getPlaceById(Long id);

    public Place getPlaceEntityById(Long id);

    public PlaceDTO createPlace(Place place);

    public PlaceDTO updatePlace(Long id, Place place);

    public void deletePlace(Long id);
}