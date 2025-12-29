package com.example.vehiclecrud.controller;

import com.example.vehiclecrud.entity.Vehicle;
import com.example.vehiclecrud.repository.VehicleRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vehicles")
public class VehicleController {

    private final VehicleRepository repository;

    public VehicleController(VehicleRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public Vehicle addVehicle(@RequestBody Vehicle vehicle) {
        return repository.save(vehicle);
    }

    @GetMapping
    public List<Vehicle> getAllVehicles() {
        return repository.findAll();
    }

    @PutMapping("/{id}")
    public Vehicle updateVehicle(@PathVariable Long id, @RequestBody Vehicle vehicle) {
        Vehicle v = repository.findById(id).orElse(null);
        if (v != null) {
            v.setVehicleNumber(vehicle.getVehicleNumber());
            v.setOwnerName(vehicle.getOwnerName());
            return repository.save(v);
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public String deleteVehicle(@PathVariable Long id) {
        repository.deleteById(id);
        return "Deleted Successfully";
    }
}
