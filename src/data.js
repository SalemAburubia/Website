import carPhoto1 from './assets/photos/received_699864093187423.webp';
import carPhoto2 from './assets/photos/received_772443625749016.webp'
import carPhoto3 from './assets/photos/received_1951212439115948.webp'

import arm1 from './assets/photos/arm1.jpg'
import arm2 from './assets/photos/arm2.jpg'
import arm3 from './assets/photos/arm3.jpg'
import arm4 from './assets/photos/arm4.jpg'
import arm5 from './assets/photos/arm5.jpg'
import arm6 from './assets/photos/arm6.jpg'
import arm7 from './assets/photos/arm7.jpg'
import arm8 from './assets/photos/arm8.jpg'
import arm9 from './assets/photos/arm9.jpg'


export const projectTemplates = [
  {
    id: 1,
    name: "ESP32 Robot Car",
    mcu: "ESP32-S3",
    category: "Robotics",
    description: "Web-controlled 4WD platform with real-time telemetry.",
    longDescription: "A modular robotics platform  features a custom motor driver carrier and a WebSocket-based control interface.",
    images: [
      carPhoto1,
      carPhoto2,
      carPhoto3
    ],
    repo: "https://github.com/salem/robot-car"
  },
  {
    id: 2,
    name: "LabVolt 5250 A0",
    mcu: "ESP32 / ROS2",
    category: "Systems",
    description: "Reverse-engineered industrial arm integration.",
    longDescription: "Integrated an legacy industrial mechanical arm with modern ROS2 nodes. Custom ESP32-S3 bridge for signal conversion.",
    images: [
      arm1,
      arm2,
      arm3,
      arm4,
      arm5,
      arm6,
      arm7,
      arm8,
      arm9
    ],
    repo: "https://github.com/salem/labvolt-arm"
  }
];