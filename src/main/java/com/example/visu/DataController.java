package com.example.visu;

import org.springframework.web.bind.annotation.*;
import org.springframework.core.io.ClassPathResource;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;

@RestController
public class DataController {

    @GetMapping(value = "/data", produces = "application/json")
    public String getData() throws IOException {
        ClassPathResource resource = new ClassPathResource("data.json");
        return new String(Files.readAllBytes(resource.getFile().toPath()));
    }
}
