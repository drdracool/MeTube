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
		final File blobIn = new File("/home/yim/projects/MeTube/src/main/resources/videos/YTDown_Shorts_Cat-Club-shorts30-viral-catclub-shorts28_Media_tY4FtT2whtc_001_720p.mp4");
		final InputStream blobIs = new FileInputStream(blobIn);
		System.out.println(blobIs);
		try {
			FileWriter writer = new FileWriter("./sample.txt");
			writer.write(Arrays.toString(blobIs.readAllBytes()));
			writer.close();
		} catch (IOException e) {
			System.out.println(e);
		}
	}

}
