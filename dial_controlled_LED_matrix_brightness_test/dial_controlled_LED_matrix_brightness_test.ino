#include <Wire.h>
#include <Adafruit_GFX.h>
#include "Adafruit_LEDBackpack.h"

Adafruit_8x8matrix matrix = Adafruit_8x8matrix();

int pot = 0;
int mappedPot = 0;

void setup() {
  Serial.begin(9600);
  
  
  matrix.begin(0x70);  // pass in the address

  pinMode(A0,INPUT);
}

void loop() {
 
 pot = analogRead(A0);

 mappedPot = map(pot, 0, 989, 0, 15);

Serial.print("pot");
Serial.println(pot);
Serial.print("mapped");
 Serial.println(mappedPot);
 
  matrix.fillScreen(LED_ON);
  matrix.writeDisplay();
  matrix.setBrightness(mappedPot);

  delay(10);
}
