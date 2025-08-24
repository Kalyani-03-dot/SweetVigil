package com.SweetVigil.Service;

import com.SweetVigil.DTO.SugarLevelDTO;
import com.SweetVigil.Entities.SugarLevelEntity;
import com.SweetVigil.Repositories.SugarLevelRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SugarLevelService {

    private final SugarLevelRepository repository;
    private final ModelMapper modelMapper;

    public SugarLevelService(SugarLevelRepository repository, ModelMapper modelMapper) {
        this.repository = repository;
        this.modelMapper = modelMapper;
    }

    public SugarLevelDTO saveSugarLevel(SugarLevelDTO dto) {
        SugarLevelEntity entity = new SugarLevelEntity();
        entity.setEmail(dto.getEmail());
        entity.setType(dto.getType());
        entity.setDate(dto.getDate());
        entity.setTime(dto.getTime());
        entity.setValue(dto.getValue());

        SugarLevelEntity saved = repository.save(entity);
        return modelMapper.map(saved, SugarLevelDTO.class);
    }

    public List<SugarLevelDTO> getSugarLevelsByEmail(String email) {
        return repository.findByEmail(email).stream()
                .map(entity -> modelMapper.map(entity, SugarLevelDTO.class))
                .collect(Collectors.toList());
    }
}
