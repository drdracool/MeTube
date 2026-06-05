package com.example.MeTube;

import jdk.swing.interop.SwingInterOpUtils;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.io.*;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;

@SpringBootApplication
public class MeTubeApplication {
	// youtube copy
	// backend and frontend for video streaming site
	// front end has search function
	// user system
	// upload videos
	// like and comment section
	public static void main(String[] args) throws FileNotFoundException {

		SpringApplication.run(MeTubeApplication.class, args);
	}

}
