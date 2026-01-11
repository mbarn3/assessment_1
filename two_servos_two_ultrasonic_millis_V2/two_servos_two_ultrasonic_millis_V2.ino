
#include <NewPing.h>
#include <Servo.h>

#define TRIGGER_PIN  4  // Arduino pin tied to trigger pin on the ultrasonic sensor.
#define ECHO_PIN     3  // Arduino pin tied to echo pin on the ultrasonic sensor.
#define MAX_DISTANCE 400

#define TRIGGER_PIN2  7  // Arduino pin tied to trigger pin on the ultrasonic sensor.
#define ECHO_PIN2     6  // Arduino pin tied to echo pin on the ultrasonic sensor.
#define MAX_DISTANCE2 400

NewPing sonar(TRIGGER_PIN, ECHO_PIN, MAX_DISTANCE); // NewPing setup of pins and maximum distance.
NewPing sonar2(TRIGGER_PIN2, ECHO_PIN2, MAX_DISTANCE2); // NewPing setup of pins and maximum distance.

Servo myservo;  // create Servo object to control a servo
Servo myservo2;

int spinTime = 500;  //time for motors to spin
int pauseTime = 4000;  //time for motors to spin
unsigned long time_now = 0;   //set time now to 0
unsigned long myTime;   //overall time since program started

int go = 120;
int stop = 89;
int back = 60;

void setup() {
  
  Serial.begin(115200);
  myservo.attach(11);  //servo pin
  myservo2.attach(10);  //servo 2 pin
  
}

void loop() {

  // Serial.print("Time: ");
 // myTime = millis();

 // Serial.println(myTime); // prints time since program started
 // delay(1);          // wait a second so as not to send massive amounts of data


 //  time_now = millis();
   


delay(50);                     // Wait 50ms between pings (about 20 pings/sec). 29ms should be the shortest delay between pings.
 
 Serial.print("Ping: ");
 Serial.print(sonar.ping_cm()); // Send ping sensor 1
 Serial.println("cm");

 Serial.print("Ping 2: ");
 Serial.print(sonar2.ping_cm()); // Send ping sensor 2
 Serial.println("cm");

 if(sonar.ping_cm()<=5){
   time_now = millis();
  
  myservo.write(go); //spin full speed clockwise
  while(millis() < time_now + spinTime);
  
    myservo.write(stop); //stop spinning

    time_now = millis();
 
  while(millis() < time_now + pauseTime);
 
    myservo.write(back); //spin full speed anti clockwise

    time_now = millis();
  
  while(millis() < time_now + spinTime);

 }else{
  
  myservo.write(stop); //stop spinning
 
 }


 if(sonar2.ping_cm()<=5){
   time_now = millis();
  
  myservo2.write(go); //spin full speed clockwise
  while(millis() < time_now + spinTime);
  
    myservo2.write(stop); //stop spinning

    time_now = millis();
 
  while(millis() < time_now + pauseTime);
 
    myservo2.write(back); //spin full speed anti clockwise

    time_now = millis();
  
  while(millis() < time_now + spinTime);

 }else{
  
  myservo2.write(stop); //stop spinning
 
 }

}
