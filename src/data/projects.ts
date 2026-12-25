import type { ImageMetadata } from "astro";

export interface Project {
    title: string;
    desc: string;
    href: string;
    image?: ImageMetadata | string;
}

export const projects: Project[] = [
    {
        title: "IoT Weather Station",
        desc: "Weather station build with an ESP32 using the BME280 sensor to monitor temp, humidity and pressure. SSD1306 to display live readings and Azure IoT Hub for cloud processing, storage, and visualization.",
        href: "https://github.com/f3rmicus/iot-weather-station",
        image: "https://fermicus.pages.gay/_astro/esp32-weather.DxABuG6p_ZGU6Di.webp",
    },
    {
        title: "CHIP-8 Emulator",
        desc: "CHIP-8 Emulator written in C++ and ported to the web with WebAssembly.",
        href: "https://github.com/f3rmicus/chip8-emulator",
        // image:
    }
]