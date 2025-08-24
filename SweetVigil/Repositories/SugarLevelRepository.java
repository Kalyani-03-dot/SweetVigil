package com.SweetVigil.Repositories;

import com.SweetVigil.Entities.SugarLevelEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SugarLevelRepository extends JpaRepository<SugarLevelEntity,Long> {
    List<SugarLevelEntity>findByEmail(String email);

}
