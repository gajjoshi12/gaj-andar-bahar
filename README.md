# 🎮 Casino Game Suite – Real-Time Virtual Card System

> **Spearheaded development of 6 virtual card games for a land-based casino**, achieving **ultra-low latency (0.1s)** using **Next.js + WebSockets** for real-time player-dealer interaction.  
> Integrated **chip-embedded cards** and **serial port hardware** for seamless real-money gameplay — now live and tested in a casino in **Goa, India**, processing **$100,000+** in secure transactions.

---

## 🚀 Overview

This project is a **real-time virtual card game platform** designed for land-based casinos.  
It combines **hardware integration**, **web-based visualization**, and **scalable backend communication** to power interactive multiplayer gameplay with live dealers and automated systems.

The system currently supports **three operational modes**:
1. 🧑‍💻 **Live Mode** – Physical cards + real dealers, fully integrated via card reader.
2. ⚙️ **Semi-Live Mode** – Hybrid control between dealer and automated systems.
3. 🤖 **Automatic Mode** – Fully autonomous, AI-driven dealing and result generation.

---

## 🕹️ Games Included

| # | Game Name | Description |
|---|------------|-------------|
| 1 | **Casino War** | Highest card wins, with war/draw logic using 6 decks. |
| 2 | **Mini Baccarat** | Classic Banker/Player version with real-time card sync. |
| 3 | **Mini Flush (Teen Patti)** | Simplified Teen Patti variant with hand rankings. |
| 4 | **Blackjack** | Dealer vs multiple players, auto score calculation. |
| 5 | **Lucky Draw** | Dealer-controlled RNG-based mini game. |
| 6 | **High-Low** | Predictive game based on next card value. |

---
## 🖼️ **Screenshots**

| Statistics Display | Dealer Panel | Player View | Game Menu |
<img width="1226" height="877" alt="ab4" src="https://github.com/user-attachments/assets/e7d01d14-b7e3-4545-b83c-95a4a60fea04" />
<img width="1231" height="652" alt="ab1" src="https://github.com/user-attachments/assets/9ed1e1a6-a29b-4c40-bab3-13de80309912" />
<img width="1227" height="885" alt="ab2" src="https://github.com/user-attachments/assets/da6659f3-7a5a-4619-94f7-426f8f417a0a" />
<img width="1226" height="656" alt="ab3" src="https://github.com/user-attachments/assets/cbe84edb-96b9-4eb8-bc90-25aa0e461bcb" />
<img width="797" height="676" alt="ab5" src="https://github.com/user-attachments/assets/14e82c3e-11df-487d-85e2-2c06e0ee4673" />


## 🧩 Core Architecture

### 🖥️ **Frontend:**  
Built with **Next.js** and **React** for a modular, fast, and scalable interface.

- **GameMenu** – Central lobby for navigation between all 6 games  
- **Player Page** – Displays player’s live cards, statistics, and betting options  
- **Dealer Page** – Full control panel for managing players, rendering cards, and results  
- **Display Page** – Real-time statistics view with 3 analytical algorithms for player insights  

### ⚙️ **Backend Communication:**
- **WebSockets** ensure sub-second latency (0.1s) across all clients  
- Optimized **pub/sub architecture** for dealer-broadcast and player-response handling  
- Smart throttling + compression for scalable real-time updates

### 🔌 **Hardware Integration:**
- Integrated **chip-embedded card reader** connected via **serial ports**  
- Real-time sync between physical cards and on-screen rendering  
- Automatic card detection, validation, and push via socket events

---

## 📊 **Statistics Display**

Players can analyze and bet based on **three built-in algorithms**:
1. **Win Rate Pattern Analysis**
2. **Card Probability Model**
3. **Trend & Prediction Visualization**

Each algorithm updates dynamically as cards are read and bets are placed.

---

## 🧠 **Technology Stack**

| Layer | Tech Used |
|-------|------------|
| **Frontend** | Next.js, React, TailwindCSS, Framer Motion |
| **Backend** | Node.js, Express, WebSocket |
| **Database** | MongoDB (Win & transaction storage) |
| **Hardware** | Serial Port Card Reader (Custom Integration) |
| **Deployment** | Deployed & tested in production at a Goa-based casino |

---



---


