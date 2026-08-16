package com.tejas.server.controller;

import com.tejas.server.model.ContactRequest;
import com.tejas.server.service.MailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class MailController {

    MailService service;

    @Autowired
    public MailController(MailService service) {
        this.service = service;
    }

    @PostMapping("/mail")
    public void sendMail(@RequestBody ContactRequest request) {
        service.sendEmail(  request);
    }
}
