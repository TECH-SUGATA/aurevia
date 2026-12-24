<div align="center">

<img src="docs/banner.png" alt="Aurevia: the AI plant therapist, shown on three phone screens" width="100%" />

# Aurevia

### The AI plant therapist that watches, diagnoses and waters, around the clock.

Live soil sensing · AI leaf diagnosis · Automatic irrigation · Indian languages · One installable web app

<br />

[![Live demo](https://img.shields.io/badge/Live_demo-Open_app-5FBF85?style=for-the-badge&logo=vercel&logoColor=white)](https://aurevia-swart-mu.vercel.app)
[![Download app](https://img.shields.io/badge/Download_app-Android_·_iPhone_·_PC-4285F4?style=for-the-badge&logo=pwa&logoColor=white)](#download-the-app)
[![License: MIT](https://img.shields.io/badge/License-MIT-E6B94A?style=for-the-badge)](LICENSE)

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express&logoColor=white)
![Turso](https://img.shields.io/badge/Turso-libSQL-4FF8D2?style=flat-square&logo=turso&logoColor=black)
![Python](https://img.shields.io/badge/Python-3-3776AB?style=flat-square&logo=python&logoColor=white)
![Raspberry Pi](https://img.shields.io/badge/Raspberry_Pi-3%2F4%2F5%2FZero_2_W-A22846?style=flat-square&logo=raspberrypi&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![Gemini](https://img.shields.io/badge/AI-Gemini_or_Claude-4285F4?style=flat-square&logo=googlegemini&logoColor=white)
![Firebase](https://img.shields.io/badge/Sign--in-Google_via_Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-no_build_step-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?style=flat-square&logo=docker&logoColor=white)

<sub>Built by <a href="https://github.com/TECH-SUGATA"><b>Sugata Nayak</b></a> · AI Engineer &amp; Full-Stack Developer · Kolkata, India</sub>

</div>

---

<div align="center">

| 📈 **Sense** | 🧠 **Understand** | 💧 **Act** | 💬 **Guide** |
|:---:|:---:|:---:|:---:|
| Soil moisture, temperature and pH, live | Health score, forecast and AI leaf diagnosis | Automatic watering with a pump failsafe | Care reminders, weekly report and assistant |

</div>

## Table of contents

- [Why Aurevia](#why-aurevia)
- [Download the app](#download-the-app)
- [Screenshots](#screenshots)
- [Features](#features)
- [How it works](#how-it-works)
- [Tech stack](#tech-stack)
- [Quick start](#quick-start)
- [Deployment guide](#deployment-guide)
- [Connect a Raspberry Pi](#connect-a-raspberry-pi)
- [Hardware and wiring](#hardware-and-wiring)
- [Configuration](#configuration)
- [Health score](#health-score)
- [API reference](#api-reference)
- [Security and privacy](#security-and-privacy)
- [Project structure](#project-structure)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Limitations](#limitations)
- [Roadmap](#roadmap)
- [License](#license)
- [Author](#author)

---

## Why Aurevia

Most houseplants do not die of neglect. They die of **too much or too little water**, and of diseases that are noticed too late. Aurevia closes that gap:

> **Sense** the soil every few seconds, **understand** it with rules and AI, **act** by running the pump, and **tell you** what happened in plain language.

It is a complete, multi-user product rather than a single-device demo. Anyone can create an account, pair their own Raspberry Pi with one command, and look after their plant from any phone, tablet or PC.

---

## Download the app

Aurevia installs straight from the browser, so there is no app store or large download. Open **[aurevia-swart-mu.vercel.app](https://aurevia-swart-mu.vercel.app)** and tap **Download app** on the login screen.

| Device | If no install window appears |
|---|---|
| **Android** (Chrome) | Menu **⋮ → Add to Home screen** or **Install app** |
| **iPhone / iPad** (Safari) | **Share → Add to Home Screen** |
| **Windows / Mac** (Chrome, Edge) | Install icon at the right of the address bar |

---

## Screenshots

<div align="center">
<img src="docs/screenshots/login.png" alt="Login screen with language choice" width="23%" />
<img src="docs/screenshots/home.png" alt="Plant dashboard with health score" width="23%" />
<img src="docs/screenshots/report.png" alt="Weekly report and care reminders" width="23%" />
<img src="docs/screenshots/trends.png" alt="Seven day moisture chart" width="23%" />
<br /><sub>Shown with sample data.</sub>
</div>

---

## Features

### 🌱 Monitor

| Feature | What you get |
|---|---|
| **Live health score** | Soil moisture, temperature and pH turned into one 0 to 100 score: Thriving, Needs care or Stressed. |
| **Alerts and care plan** | Warnings for dry or wet soil, a low tank, an offline Pi and out-of-range values, with what to do next. |
| **Watering forecast** | Estimates when the soil will need water from how fast it is drying. |
| **Trends and export** | Live, 24 hour, 7 day and 30 day charts, plus CSV download. |
| **My garden** | All your plants and their health at a glance. |
| **Plant types** | Healthy ranges and watering threshold for tropicals, succulents, herbs, ferns and general houseplants. |

### 💧 Water

| Feature | What you get |
|---|---|
| **Automatic watering** | The pump runs when moisture drops below the plant's threshold, with a cooldown between runs. |
| **Water now** | One tap. The order reaches the Pi with its next reading. |
| **Pump failsafe** | Auto-watering pauses if 3 waterings in a row do not raise soil moisture. |

### 🍃 Care

| Feature | What you get |
|---|---|
| **AI leaf diagnosis** | Take a photo with the in-app camera or upload one. You get a diagnosis, confidence, severity and care steps. |
| **Leaf journal** | Past scans, which you can delete one at a time or all at once. |
| **Disease library** | A searchable guide to common houseplant problems. |
| **Plant assistant** | Ask by typing or voice. Answers use your plant's latest readings. |
| **Care reminders** | Wipe leaves, turn the pot, feed and repot. |
| **Weekly report** | This week against last week. Share it or save it as PDF. |
| **Growth timeline** | Weekly photos and a profile picture for each plant. |

### 👤 Account and app

| Feature | What you get |
|---|---|
| **Sign in your way** | Email and password, or Continue with Google. Set or change your password any time. |
| **11 languages** | English, हिन्दी, বাংলা, मराठी, తెలుగు, தமிழ், ગુજરાતી, ಕನ್ನಡ, മലയാളം, ਪੰਜਾਬੀ, ଓଡ଼ିଆ. |
| **Installable app** | Add it to your phone or computer like a normal app. Light, dark or automatic theme. |
| **Push notifications** | Optional alerts for a low tank, paused watering, dry soil or an offline Pi. Needs VAPID keys. |
| **Account controls** | Log out of all devices, or delete your account and its data. |
| **One-command Pi setup** | A short pairing code links a Pi to your account. |

---

## How it works

```mermaid
flowchart LR
    subgraph PI["Raspberry Pi"]
        S1["Soil moisture<br/>(ADS1115)"]
        S2["pH probe<br/>(ADS1115)"]
        S3["Temperature<br/>(DS18B20)"]
        P["Pump relay"]
    end

    subgraph SRV["Aurevia server (Node.js)"]
        A["Accounts<br/>& pairing"]
        H["Health score<br/>& rules"]
        W["Auto-watering<br/>& queue"]
        AI["AI gateway<br/>Gemini / Claude"]
    end

    DB[("Turso<br/>libSQL database")]

    subgraph APP["Web app (PWA)"]
        D["Dashboard"]
        L["Leaf scan"]
        C["Ask Aurevia"]
    end

    S1 & S2 & S3 -- "reading every 10 s" --> H
    H --> W
    W -- "run pump N ml" --> P
    D <--> A
    L --> AI
    C --> AI
    H --> D
    SRV <--> DB
```

**The control loop**

1. Every **10 seconds** the Pi posts a reading to the server.
2. The server stores it in Turso, computes the health score and decides whether the plant needs water.
3. The reply can contain an order: *"run the pump for N ml"*. This happens either because moisture is below the plant's threshold (auto-watering) or because the user tapped **Water now**.
4. A watering is **logged only when the order is actually delivered** to the Pi.
5. The server then waits **30 minutes** before it will water the same plant automatically again.

---

## Tech stack

| Layer | Technology |
|---|---|
| **Frontend** | HTML5, CSS3 and vanilla JavaScript. No framework and no build step. |
| **App features** | Progressive Web App (service worker, manifest), Web Push, camera, speech recognition, Web Share, print to PDF, SVG charts |
| **Backend** | Node.js 20+, Express 4 |
| **Database** | [Turso](https://turso.tech) (libSQL) through `@libsql/client`, or a local SQLite file for development |
| **Authentication** | Own session cookies, scrypt password hashing, Firebase Authentication for Google sign-in (`firebase-admin`) |
| **AI** | Google Gemini (with automatic model fallback) or Anthropic Claude |
| **Notifications** | `web-push` with VAPID keys |
| **Device** | Python 3, `gpiozero`, `lgpio`, Adafruit ADS1x15, systemd |
| **Hosting** | Vercel (web app) + Render (API) + Turso (data), or Docker Compose with Caddy |
| **Tests** | Node's built-in test runner |

---

## Quick start

### Try it locally in two minutes

```bash
git clone https://github.com/TECH-SUGATA/aurevia.git
cd aurevia/server
npm install
npm start
```

Open **http://localhost:3001**, create an account, and you have a working app. With no Turso variables set, the server uses a local SQLite file at `./data/aurevia.db`.

To run locally against your Turso database instead:

```bash
TURSO_DATABASE_URL=libsql://your-db.turso.io TURSO_AUTH_TOKEN=your-token npm start
```

The console prints `Aurevia DB: using Turso` when it is connected.

### Simulate a plant (no hardware needed)

In a second terminal:

```bash
AUREVIA_SERVER=http://localhost:3001 python3 pi/aurevia_pi.py --simulate
```

The simulator prints a **pairing code**. Enter it in the app under **Me → Connect a Raspberry Pi** and live readings start flowing.

---

## Deployment guide

### Step 1: Create the Turso database (all deployments)

```bash
turso auth login
turso db create aurevia
turso db show aurevia --url          # libsql://aurevia-yourname.turso.io
turso db tokens create aurevia       # your auth token, keep it secret
```

You do not need to create tables by hand. The server creates them automatically on first start.

> **Never commit your `TURSO_AUTH_TOKEN`.** Keep it only in your host's environment settings or a local `.env` file (which is git-ignored). If it ever leaks, create a new token with `turso db tokens create` and remove the old one.

Pick the hosting path that fits your budget.

### Option A: Docker on a VPS (production)

Best for a permanent, always-on instance with automatic HTTPS.

```bash
git clone https://github.com/TECH-SUGATA/aurevia.git && cd aurevia
cp .env.example .env        # set DOMAIN, GITHUB_REPO, INVITE_CODE, TURSO_* and an AI key
docker compose up -d --build
```

Point a domain's **A record** at the server first. Caddy then obtains the HTTPS certificate on its own. Your data lives in Turso, so a server rebuild does not lose it.

### Option B: Render + Vercel (free demo)

| Part | Where | Setup |
|---|---|---|
| **Backend and AI** | [Render](https://render.com) | New Web Service, runtime **Docker**, plan **Free**. Add the environment variables from [Configuration](#configuration), including `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` and `TRUST_PROXY=1`. |
| **Frontend** | [Vercel](https://vercel.com) | Import the repository, preset **Other**, root `./`. The included `vercel.json` serves `server/public` and proxies `/api/*` to Render. |
| **Database** | [Turso](https://turso.tech) | Created in Step 1. Only the Render service needs its variables. |

Before deploying the frontend, edit the `destination` URL in [`vercel.json`](vercel.json) so it points at **your** Render address.

After the first Render deploy, open **Logs** and look for `Aurevia DB: using Turso`.

**Continue with Google (optional):**

1. In the [Firebase console](https://console.firebase.google.com), create a project and enable **Authentication → Sign-in method → Google**.
2. Add your website address under **Authentication → Settings → Authorized domains**.
3. Set the four `FIREBASE_*` variables on the server from **Project settings → Your apps**.

> ⚠️ **Free-plan behaviour:** Render's free instances sleep when idle, so the first request can take about a minute. Your data is safe, because it is stored in Turso and not on the Render disk.

### Option C: Any Node host

Run `npm install --omit=dev && node src/server.js` inside `server/`. Set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`, and set `TRUST_PROXY=1` when the app sits behind an HTTPS proxy, so cookies are marked `Secure`.

### Check that data reaches Turso

Create an account in the app, then run:

```bash
turso db shell aurevia ".tables"
turso db shell aurevia "SELECT id, email, created_at FROM users;"
```

You can also open the Turso dashboard, select the database and use **Edit Data**.

---

## Connect a Raspberry Pi

1. **Create an account** in the app (**Create an account** on the login screen).
2. **Wire your sensors** using the table in the next section.
3. **Run the installer** on the Pi. The **Me** tab shows this exact command with your server address filled in:
   ```bash
   curl -fsSL https://raw.githubusercontent.com/TECH-SUGATA/aurevia/main/pi/install.sh | \
     AUREVIA_REPO=https://github.com/TECH-SUGATA/aurevia.git \
     AUREVIA_SERVER=https://your-server bash
   ```
4. The Pi prints a **pairing code** (also in `journalctl -u aurevia-pi -f`).
5. In the app open **Me → Connect a Raspberry Pi**, enter the code and name your plant. Readings appear within seconds.

The installer sets up a Python virtual environment, enables I2C and 1-Wire, and installs a **systemd service** so the client starts on boot. Reboot once after the first install so I2C and 1-Wire are active.

To disconnect a Pi, press **Remove** in the app. The Pi then asks for a new pairing code.

---

## Hardware and wiring

**Supported boards:** Raspberry Pi 3, 4, 5 and Zero 2 W.

| Part | Purpose |
|---|---|
| ADS1115 ADC module | The Pi has no analog inputs, so this reads moisture and pH |
| Capacitive soil moisture sensor v1.2 | Soil moisture |
| pH probe and module (for example PH-4502C) | Soil pH |
| DS18B20 temperature sensor and 4.7 kΩ resistor | Temperature |
| 5 V relay module, small pump, tubing, tank | Watering |
| Separate 5 V supply for the pump | **Never power the pump from the Pi pins** |

| From | To |
|---|---|
| ADS1115 VDD / GND | Pi 3.3 V (pin 1) / GND (pin 6) |
| ADS1115 SDA / SCL | Pi pin 3 / pin 5 |
| Moisture sensor signal | ADS1115 **A0** (powered from 3.3 V) |
| pH module signal | ADS1115 **A1** (keep it under the ADS1115 supply voltage; use a voltage divider if the module outputs up to 5 V) |
| DS18B20 data | Pi pin 7 (GPIO4), with the 4.7 kΩ resistor between data and 3.3 V |
| Relay IN | Pi pin 11 (GPIO17); relay VCC to 5 V, GND to GND |
| Pump | Through the relay COM / NO terminals, on its own supply |

**Verify after rebooting:** `i2cdetect -y 1` should show `48`, and `ls /sys/bus/w1/devices` should list a `28-…` folder.

### Calibration

Edit `~/.aurevia/aurevia.env` on the Pi, then run `sudo systemctl restart aurevia-pi`.

| Variable | How to measure |
|---|---|
| `MOIST_DRY_V` / `MOIST_WET_V` | Sensor voltage in open air / in a glass of water |
| `PH_V7` / `PH_V4` | Voltage in pH 7.00 / pH 4.00 buffer solution |
| `ML_PER_SEC` | Time the pump filling a measuring cup |
| `PUMP_PIN`, `PUMP_ACTIVE_LOW` | Relay pin and polarity (most relay boards switch ON with LOW) |

> Test the pump with an **empty tube** first. A single watering is capped at **60 seconds** on the Pi.

---

## Configuration

All server settings are environment variables. Copy `.env.example` to `.env` (Docker) or set them in your host's dashboard.

| Variable | Default | Description |
|---|---|---|
| `TURSO_DATABASE_URL` | *(empty)* | Your Turso database URL, starting with `libsql://`. If empty, the server uses a local SQLite file. |
| `TURSO_AUTH_TOKEN` | *(empty)* | Your Turso auth token. **Keep it secret.** |
| `DOMAIN` | - | Your domain. Used by Caddy for HTTPS (Docker deployment). |
| `INVITE_CODE` | *(empty)* | If set, sign-up requires this code. **Strongly recommended**, so strangers cannot spend your AI quota. |
| `GEMINI_API_KEY` | *(empty)* | Free key from [Google AI Studio](https://aistudio.google.com). Enables real leaf diagnosis and chat. |
| `GEMINI_MODEL` | `gemini-3.8-flash` | Gemini model name. The server retries when Google is busy and falls back to other models automatically. |
| `GEMINI_CHAT_MODEL` | `gemini-3.5-flash-lite` | Faster, lighter model used first for chat. |
| `GEMINI_FALLBACKS` | `gemini-3.7-flash,gemini-3.6-flash,gemini-3.5-flash-lite` | Models tried, in order, when the main one fails. |
| `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_APP_ID` | *(empty)* | Enables Continue with Google through Firebase Authentication. Add your site under Authorized domains. |
| `ANTHROPIC_API_KEY` | *(empty)* | Optional paid alternative. If set, it takes priority over Gemini. |
| `ANTHROPIC_MODEL` | `claude-sonnet-5-5` | Claude model name. |
| `AI_DAILY_LIMIT` | `30` | AI requests allowed per user per day. |
| `GITHUB_REPO` | *(empty)* | `owner/name`. Fills in the Pi install command shown in the app. |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` | *(empty)* | Enable push notifications. Create once with `npx web-push generate-vapid-keys`. |
| `VAPID_SUBJECT` | `mailto:admin@example.com` | Your contact address, sent to push services. |
| `READING_DETAIL_DAYS` | `14` | Older readings are thinned to one per plant per hour. `0` keeps everything. |
| `PORT` | `3001` | HTTP port. |
| `DB_FILE` | `./data/aurevia.db` | Local SQLite file, used only when `TURSO_DATABASE_URL` is not set (local development). |
| `TRUST_PROXY` | `0` | Set to `1` behind an HTTPS proxy (Caddy, Render, Nginx, Vercel rewrites). The Dockerfile sets it to `1`. |

Without any AI key the app still works fully and returns clearly marked **demo** answers.

---

## Health score

Each reading is compared with a healthy range for the selected plant type (the table shows the general houseplant type). The score starts at 100 and loses points in proportion to how far a value is outside its range, and it never drops below 20.

| Metric | Healthy range |
|---|---|
| Soil moisture | 45 – 70 % |
| Temperature | 18 – 28 °C |
| Soil pH | 5.8 – 7.0 |

| Score | Label |
|---|---|
| 75 and above | **Thriving** |
| 55 – 74 | **Needs care** |
| Below 55 | **Stressed** |

---

## API reference

All endpoints are under `/api`. Browser calls use an HttpOnly session cookie. Devices use a per-device token.

<details>
<summary><b>Accounts and session</b></summary>

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/signup` | Create an account (invite code if required). Rate limited. |
| `POST` | `/auth/login` | Log in. Rate limited. |
| `POST` | `/auth/logout` | End the session. |
| `GET` | `/auth/me` | Current user. |
| `POST` | `/auth/google` | Sign in or sign up with a Google (Firebase) token. |
| `POST` | `/auth/google/link` | Connect Google to the current account. |
| `POST` | `/auth/password` | Set or change the password. Needs the current password or a Google confirmation. |
| `POST` | `/account/logout-all` | End every session. |
| `POST` | `/account/delete` | Delete the account and its data. |
| `GET` | `/health` | Server status, AI availability and healthy ranges. |

</details>

<details>
<summary><b>Devices</b></summary>

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/device/register` | A Pi registers and receives a pairing code. |
| `POST` | `/device/readings` | A Pi posts a reading and receives any pump order. |
| `POST` | `/devices/claim` | A user claims a Pi with its pairing code. |
| `GET` | `/devices` | List the user's devices. |
| `DELETE` | `/devices/:id` | Remove a device and revoke its token. |

</details>

<details>
<summary><b>Plants and watering</b></summary>

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/plants` | List the user's plants with current status. |
| `GET` | `/plants/:id` | One plant. |
| `PUT` | `/plants/:id/settings` | Rename the plant, set its type, toggle auto-watering and set the dry threshold (10 to 60 %). |
| `DELETE` | `/plants/:id` | Remove a plant. |
| `GET` | `/plants/:id/readings` | Reading history (up to 500). |
| `POST` | `/plants/:id/water` | Queue a manual watering. |
| `GET` | `/plants/:id/insights` | Forecast, alerts and care plan. |
| `GET` | `/plants/:id/history?range=24h\|7d\|30d` | Averaged trend points and statistics. |
| `GET` | `/plants/:id/export.csv` | Newest 20,000 readings as CSV. |
| `GET` | `/plants/:id/scans` | Last 20 leaf scans. |
| `GET` | `/scans` | Your last 20 leaf scans. |
| `DELETE` | `/scans/:id`, `/scans` | Delete one scan, or all of your scans. |
| `POST` | `/plants/:id/resume` | Clear the pump failsafe. |
| `POST` | `/plants/:id/refill` | Mark the water tank as refilled. |
| `GET` | `/plants/:id/watering` | Watering history. |
| `GET` | `/plants/:id/report` | This week compared with the week before. |
| `GET`, `POST` | `/plants/:id/care`, `/plants/:id/care/:task` | Care reminders, and mark one done. |
| `GET`, `POST`, `DELETE` | `/plants/:id/photos`, `/plants/:id/photos/:photo` | Growth timeline photos. |
| `PUT`, `GET` | `/plants/:id/avatar`, `/avatars` | Plant pictures. |

</details>

<details>
<summary><b>Notifications</b></summary>

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/push/subscribe`, `/push/unsubscribe` | Turn notifications on or off for a device. |
| `POST` | `/push/test` | Send a test notification. |

</details>

<details>
<summary><b>AI</b></summary>

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/scan` | Diagnose a leaf photo (JPEG, PNG or WebP, base64). |
| `POST` | `/chat` | Ask a plant-care question with the plant's latest readings as context. |

AI endpoints require a login and are rate limited per minute and per day.

</details>

---

## Security and privacy

- **Passwords** are hashed with scrypt. **Sessions** use HttpOnly, SameSite=Strict cookies, marked Secure behind HTTPS.
- **Google sign-in** on an existing account keeps the password only in a browser that has already used it. Elsewhere the old password is removed and other sessions are ended, because sign-up does not verify email ownership.
- **Cross-site writes are refused** by an Origin check, and security headers block the app from being framed.
- **Device tokens** are random secrets stored only as a hash. Pairing codes are single use and expire after 1 hour.
- **Isolation:** every plant, reading, photo and device is scoped to its owner, covered by automated tests.
- **Rate limits** apply to sign-up, login, password changes, device registration, pairing, photo uploads and AI calls.
- **Quotas:** up to 5 devices and 10 plants per user, and 52 timeline photos per plant.
- **Pump safety:** a watering is capped at 60 seconds on the Pi, with a 30-minute cooldown between automatic waterings.
- **Secrets** are read from environment variables. Never commit them.
- **What is stored:** timeline photos and plant pictures are saved in your database. Leaf scan photos are sent to the AI provider when a key is configured and are not saved on the server; a small thumbnail stays in your browser.

---

## Project structure

```text
aurevia/
├── server/
│   ├── src/
│   │   ├── server.js       Routes, auth, rate limits, watering logic
│   │   ├── features.js     Report, care reminders, photos, account controls, data cleanup
│   │   ├── db.js           Database connection and schema
│   │   ├── health.js       Plant types, healthy ranges and score
│   │   ├── insights.js     Forecast, alerts and care plan
│   │   ├── ai.js           Gemini / Claude gateway with fallback
│   │   ├── google.js       Google sign-in verification
│   │   └── push.js         Push notifications
│   ├── public/
│   │   ├── index.html      The web app
│   │   ├── extras.js       Report, photos, disease library, account, install
│   │   ├── i18n.js         Languages
│   │   ├── sw.js           Service worker
│   │   └── manifest.webmanifest
│   └── test/api.test.js    Integration tests
├── pi/                     Raspberry Pi client, installer and systemd unit
├── docs/screenshots/       Images used in this README
├── Dockerfile · docker-compose.yml · Caddyfile
├── vercel.json             Web app hosting, /api proxy and security headers
└── LICENSE
```

---

## Testing

```bash
cd server
npm install
npm test
```

The tests cover sign-up, login, Google sign-in, password changes, Pi pairing, watering and the pump failsafe, **user data isolation**, photos, account deletion, data cleanup and cross-site request blocking. They use an in-memory database and never touch your Turso data.

---

## Troubleshooting

| Problem | What to do |
|---|---|
| A new feature does not appear | Press **Ctrl + Shift + R**, or close the app fully and open it again. |
| Vercel did not deploy the latest commit | **Deployments → ⋯ → Create Deployment → `main`**. |
| First request is very slow | Free Render services sleep when idle. Wait about a minute. |
| "Wrong email or password" after using Google | Sign in with Google, then **Me → Password → Save with Google**. |
| Google sign-in says the address is not allowed | Add your website under Firebase **Authorized domains**. |

---

## Limitations

- **No email verification or password reset by email.** Accounts with Google connected can set a new password after confirming with Google. Set `INVITE_CODE` if you do not want open sign-up.
- **Translations are partial.** Hindi covers most screens; other languages cover menus, login and main headings and buttons. Corrections are welcome.
- **AI can be wrong.** Treat diagnoses and the disease library as guidance.
- **Turso free plan has monthly limits.** A Pi reporting every 10 seconds sends about 8,600 readings a day. Readings older than 14 days are thinned to one per hour (`READING_DETAIL_DAYS`).
- **Not a safety system.** This is a learning project. Do not rely on it for plants you cannot afford to lose.

---

## Roadmap

- [x] Historical charts and CSV export
- [x] Plant types, push notifications and automatic cleanup of old readings
- [x] Google sign-in, Indian languages, weekly report and photo timeline
- [ ] Email verification and password reset by email
- [ ] Full translation of every screen
- [ ] Demo mode without a Raspberry Pi
- [ ] Admin panel

Ideas and pull requests are welcome.

---

## License

Released under the [MIT License](LICENSE). © 2026 Sugata Nayak.

---

## Author

<div align="center">

**Sugata Nayak**
AI Engineer · Full-Stack Developer · Open-Source Contributor
Kolkata, India

[![GitHub](https://img.shields.io/badge/GitHub-TECH--SUGATA-181717?style=flat-square&logo=github)](https://github.com/TECH-SUGATA)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-sugata--nayak-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/sugata-nayak-343099322/)
[![Portfolio](https://img.shields.io/badge/Portfolio-tech--sugata.github.io-5FBF85?style=flat-square)](https://tech-sugata.github.io/PORTFOLIO/#contact)
[![Email](https://img.shields.io/badge/Email-sugatanayak65@gmail.com-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:sugatanayak65@gmail.com)

<sub>If Aurevia helped or inspired you, please consider giving the repository a ⭐</sub>

</div>
