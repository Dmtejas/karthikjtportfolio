package com.tejas.server.service;

import com.tejas.server.model.ContactRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class MailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendEmail(ContactRequest request) {

        String subject = (request.getSubject() == null || request.getSubject().isBlank())
                ? "Portfolio Contact"
                : request.getSubject();

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo("karthikjt766@gmail.com");
        message.setSubject("New message from " + request.getName());

        message.setText(
                "You received a new message from your portfolio:\n\n" +
                        "Name: " + request.getName() + "\n" +
                        "Email: " + request.getEmail() + "\n\n" +
                        "Message:\n" + request.getMessage()
        );

        message.setReplyTo(request.getEmail());

        mailSender.send(message);
    }
}