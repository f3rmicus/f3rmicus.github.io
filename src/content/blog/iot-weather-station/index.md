---
title: "Making an IoT Weather Station with ESP32"
description: "How I made my first IoT project and my thought process as a beginner in hardware and embedded programming."
date: "2026-12-25"
image: "./assets/esp32-iot.webp"
---

## Introduction

For this project, I'll be building an IoT weather station using an ESP32 microcontroller and BME280 sensor for reading temperature, pressure and humidity and Azure for data storage, processing and visualization.

In the first part, I'll use Arduino IDE to write the firmware which I'll run on the ESP32 microcontroller, and for the second part, I'll use Azure IoT Hub to recieve telemetry from the ESP32 which I'll process with Azure Functions, storage using Cosmos DB and host an interactive dashboard on Azure Static Web Apps.

## Schema

![](./assets/weather_bb.png)

For this project to work we require a microcontroller. You can think of this as a tiny single-chip computer designed to manage specific tasks without requiring an operating system. We'll be using the ESP32 DevKit v1 for this. To capture temperature, humidity and air pressure data, we'll be using the BME280 sensor which we'll recieve readings from over I$^2$C, and display them on an SSD1306 0.96" monochrome OLED display. *All components are mounted onto a breadboard and connected with M2M jumper wires.*

:::tip
ESP32 microcontrollers support wifi out-of-the-box. This becomes hand later when we send telemetry over MQTT to Azure IoT hub.
:::

## Setting up the environment

Before we write code, we'll set up the development environment. We'll do this by first installing the board manager by navigating to **Board Manager** on the left-hand panel and searching for **esp32 by Espressif Systems**:

![](./assets/arduino/ard1.png)

Next we'll navigate to **Tools > Board > esp32** to select the board we're using. Since I've using the ESP32 DevKit v1, I've selected `ESP32 Dev Module`.

![](./assets/arduino/ard2.png)

As we progress, we'll be installing the required dependencies, so don't worry about them.

## Printing BME280 Sensor Readings to the Serial Monitor

Now that we've set up the dev environment we need to compile, flash and run the firmware on the ESP32. We'll start by reading the BME280 sensor data and printing it to the serial monitor.

In the editor panel you'll find some boilerplate code. `setup()` is where we configure and initialize peripherals and services. Code in this block runs once. `loop()` is the main application logic which will run continuously (hence the name loop). 

We'll start by setting the baud rate to `115200`, this determines the speed of serial communication between the ESP32 and the serial monitor. We'll also initialize I2C by cofiguring ESP32's GPIO 21 and 22 pins as SDA and SCL, respectively. This is where synchornized data will be send over to the ESP32.

```cpp
#include <Arduino.h>
#include <Wire.h>

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);
}

void loop() {
  // put your main code here, to run repeatedly:
}
```

:::info[I2C protocol]{collapsible}

The I2C protocol is a synchornous serial communication protocol which uses the Serial Data Line (SDL) and the Serial Clock Line (SCL) to connect controller devices such as microcontrollers and processors to target devices such as peripheral devices. It uses half-duplex communication, which means there's only one single controller/target sending data on the bus at a time.

:::

To initialize and read BME280 sensor data, we need to install the **Adafruit Unified Sensor Library** and the **Adafruit BME280 Library**. You can do this by navigating to the **Library Manager** and searching **Adafruit BME280 Library by Adafruit**. This should install 2 additional libraries as dependencies:

![](./assets/arduino/ard3.png)

Next, we'll call the `begin()` method and pass the I2C addess into it. Our `setup` now becomes:

```cpp ins={3, 4, 6, 12-17}
#include <Arduino.h>
#include <Wire.h>
#include <Adafruit_Sensor.h>
#include <Adafruit_BME280.h>

Adafruit_BME280 bme;

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);

  // initialize BME280
  if (!bme.begin(0x76)) {
    Serial.println("Failed to initialize BME280.");
    while(1);
  }
  Serial.println("BME280 initialized.");
}
```

Now we can read sensor data. This is done inside `loop()` since we'll want to continuous read data from the sensor as long as the ESP32 is powered on. `loop` now becomes:

```cpp
void loop() {
  float temp = bme.readTemperature();
  float humidity = bme.readHumidity();
  float pressure = bme.readPressure() / 100.0F;

  Serial.printf(
    "Temperature: %.1f °C | Humidity: %.1f % | Pressure: %.1f hPa\n",
    temp, humidity, pressure
  );

  delay(30000);
}
```

`delay(30000)` pauses program execution for 30 seconds (30,000 milliseconds). This however is **blocking**, meaning other independent processes will not be able to execute. We can making this non-blocking by using `millis()`.

```cpp
#include <Arduino.h>
#include <Wire.h>
#include <Adafruit_Sensor.h>
#include <Adafruit_BME280.h>

unsigned long prev_time = 0; // time last read
const unsigned long interval = 30000UL;

Adafruit_BME280 bme;

void setup() {
  Serial.begin(115200);
  Wire.begin(21, 22);

  // initialize BME280
  if (!bme.begin(0x76)) {
    Serial.println("Failed to initialize BME280.");
    while(1);
  }
  Serial.println("BME280 initialized.");

  prev_time = millis() - interval; // read immediately
}

void loop() {

  unsigned long cur_time = millis(); // get uptime

  if (cur_time - prev_time > interval) {
    prev_time = cur_time;

    float temp = bme.readTemperature();
    float humidity = bme.readHumidity();
    float pressure = bme.readPressure() / 100.0F;

    Serial.printf("Temperature: %.1f °C | Humidity: %.1f % | Pressure: %.1f hPa\n", temp, humidity, pressure);
  }
}
```

We can now compile and flash our firmware into the ESP32. This is done by connecting our computer to the ESP32's USB port via a data USB then clicking the **Verify** button in the top left, then the **Upload** button besides it.

![](./assets/arduino/ard4.png)


## Displaying BME280 readings on OLED display

```cpp
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>
```

```cpp {title="src/main.cpp"}
#define SCREEN_WIDTH 128
#define SCREEN_HEIGHT 64

Adafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire,  -1);
```

```cpp {title="src/main.cpp"}
if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
  Serial.println("Failed to initialize SSD1306.");
  while(1) delay(10);
}
Serial.println("SSD1306 initialized.");

// SSD1306 configs
display.setTextColor(1);
display.setTextWrap(false);
display.cp437(true);
display.clearDisplay();
```

```cpp {title="src/main.cpp"}
void drawScreen(float temp, float humidity, float pressure) {
    display.clearDisplay();

    // temerature reading
    display.setCursor(3, 4);
    display.print("Temperature:");

    display.setCursor(3, 14);
    display.print(temp, 1);
    display.write(248);
    display.print("C");

    // humidity reading
    display.setCursor(3, 24);
    display.print("Humidity:");

    display.setCursor(3, 33);
    display.print(humidity, 1);
    display.print(" %");

    // pressure_reading
    display.setCursor(4, 44);
    display.print("Pressure:");

    display.setCursor(3, 53);
    display.print(pressure, 1);
    display.print(" hPa");
    
    // flipper zero dolphin to fill space
    display.drawBitmap(69, 1, dolphin_bits, 59, 63, 1);
    display.display();
}
```

```cpp {title="src/main.cpp", hl_lines=15}
void loop() {
  // put your main code here, to run repeatedly:
  unsigned long cur_time = millis();

  if (cur_time - prev_time >= interval) {
    prev_time = cur_time;

    float temp = bme.readTemperature();
    float humidity = bme.readHumidity();
    float pressure = bme.readPressure() / 100.0F;

    // debug
    Serial.printf("Temperature: %.1f °C | Humidity: %.1f % | Pressure: %.1f hPa\n", temp, humidity, pressure);

    drawScreen(temp, humidity, pressure);
  }
}
```

## Connecting to WiFi

## Timestamps with NTP

## Azure IoT Hub

Networking & Add-on leave as default.

![](./assets/azure-iot/00-menu.png)

![](./assets/azure-iot/01-basics.png)

![](./assets/azure-iot/02-management.png)

![](./assets/azure-iot/03-overview.png)

![](./assets/azure-iot/04-budget-1.png)

![](./assets/azure-iot/05-resources.png)

![](./assets/azure-iot/06-goto-devices.png)

![](./assets/azure-iot/07-add-device.png)

![](./assets/azure-iot/08-create-device.png)

![](./assets/azure-iot/09-keys.png)


## Sending telementry over MQTT

## Front End


[^1]: [A Basic Guide to I2C (Texas Instrument), Joseph Wu](http://ti.com/lit/an/sbaa565/sbaa565.pdf?ts=1796708603403&ref_url=https%253A%252F%252Fwww.ti.com%252Fsitesearch%252Fen-us%252Fdocs%252Funiversalsearch.tsp%253FlangPref%253Den-US%2526nr%253D103213%2526searchTerm%253Di2c)

<!--[^4]: [ESP32 Client-Server Wi-Fi Communication Between Two Boards](https://randomnerdtutorials.com/esp32-client-server-wi-fi/)

[^2]: [ESP32 NTP Client-Server: Get Date and Time (Arduino IDE)](https://randomnerdtutorials.com/esp32-date-time-ntp-client-server-arduino/)

[^3]: [](https://randomnerdtutorials.com/esp32-cloud-mqtt-broker-sim800l/)-->

<!--get date [^2]

cloud [^3]

wifi [^4]-->