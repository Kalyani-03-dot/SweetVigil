package com.SweetVigil.Controllers;

import com.SweetVigil.DTO.SugarLevelDTO;
import com.SweetVigil.Service.SugarLevelService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sugar-levels")
@CrossOrigin(origins = "http://localhost:3000") // React CORS
public class SugarLevelController {

    private final SugarLevelService sugarLevelService;

    public SugarLevelController(SugarLevelService sugarLevelService) {
        this.sugarLevelService = sugarLevelService;
    }

    @PostMapping
    public ResponseEntity<SugarLevelDTO> addReading(@RequestBody @Valid SugarLevelDTO sugarLevelDTO) {
        try {
            System.out.println("Received: " + sugarLevelDTO);
            SugarLevelDTO saved = sugarLevelService.saveSugarLevel(sugarLevelDTO);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            e.printStackTrace(); // log the full error in terminal
            return ResponseEntity.internalServerError().build();
        }
    }



    @GetMapping
    public ResponseEntity<List<SugarLevelDTO>> getReadingsByEmail(@RequestParam String email) {
        List<SugarLevelDTO> readings = sugarLevelService.getSugarLevelsByEmail(email);
        return ResponseEntity.ok(readings);
    }
}
