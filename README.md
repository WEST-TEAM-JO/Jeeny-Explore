# Jeeny Explore

### Smart Mobility Meets Intelligent Tourism
<p align="center">
<b>Explore Smarter. Move Better. Experience More.</b>
</p>
<p align="center">
<img src="https://img.shields.io/badge/Smart_Mobility-16875A?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Smart_Tourism-16875A?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Artificial_Intelligence-24292E?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Status-MVP-orange?style=for-the-badge"/>
</p>
<p align="center">
<img src="https://img.shields.io/badge/Built_with-Replit-F26207?style=flat-square&logo=replit&logoColor=white"/>
<img src="https://img.shields.io/badge/Hosted_on-GitHub_Pages-222222?style=flat-square&logo=github"/>
<img src="https://img.shields.io/badge/Location-Amman%2C_Jordan-16875A?style=flat-square"/>
</p>

---

## Live Demo

**[Explore Jeeny Explore](https://west-team-jo.github.io/Jeeny-Explore/)**
> Early-stage MVP. Backend connectivity on GitHub Pages is currently undergoing deployment updates and validation.

---

## About the Project

Jeeny Explore is an intelligent mobility and tourism platform designed for both tourists and locals in Jordan.

Developed by **Team WEST** during the **Jeeny Micro-Mobility Hackathon**, the project was initially built within 48 hours using Replit.

Our core objective is to recommend suitable transportation options while transforming mobility into a complete exploration experience.

Rather than simply connecting point A to point B, Jeeny Explore helps users discover where to go, what to experience, and how to get there.

## The Problem

Exploring a city often involves multiple challenges:

- Choosing the most suitable transportation option.

- Navigating unfamiliar destinations and challenging terrain.

- Managing travel expenses and limited time.

- Discovering places that match personal interests.

- Planning multiple destinations efficiently.

- Considering weather and mobility limitations.

Jeeny Explore brings these decisions together into a single platform.

## Why Amman?

Amman was selected as our starting point because of its diverse destinations, distinctive hilly terrain, and urban mobility challenges.

It provides a meaningful environment for exploring intelligent and sustainable transportation solutions.

---

## Key Features

### 01 | Intelligent Transportation Recommendations

The core functionality of Jeeny Explore is recommending suitable transportation options based on journey requirements.

| Transportation | Application |

|---|---|

| Walking | Short-distance exploration |

| E-Scooter | Alternative urban mobility |

| E-Bike | Flexible and sustainable mobility |

| Car | Longer journeys and challenging conditions |

The platform includes a Smart Auto mode designed to evaluate transportation options according to:

- Distance and estimated travel duration.

- Terrain and uphill slopes.

- Available budget.

- Available time.

- Walking tolerance.

- User preferences.

- Weather conditions.

E-scooter and e-bike options are included in the prototype's mobility model, while live routing support currently focuses on walking and car routes.

### 02 | Smart Multi-Stop Route Planner

- Plan journeys involving multiple destinations.

- Calculate individual journey segments.

- Customize destination order.

- Estimate travel distance and duration.

- Compare transportation alternatives.

- Visualize routes on an interactive map.

- Save personalized trips locally.

Available planning modes include:

| Mode | Priority |

|---|---|

| Smart | Balanced recommendations |

| Budget | Lower estimated transportation costs |

| Fastest | Reduced travel time |

| Comfort | More comfortable travel options |

| Eco | Sustainable transportation alternatives |

### 03 | Terrain-Aware Mobility

Designed around Amman's geographical challenges.

- Elevation profile visualization.

- Uphill slope analysis.

- Terrain difficulty classification.

- Steep-route warnings.

- Alternative transportation suggestions.

- Walking distance considerations.

### 04 | AI Tourism Assistant

A conversational assistant designed to help users:

- Discover attractions and local experiences.

- Generate personalized trip suggestions.

- Find destinations based on their interests.

- Explore budget-friendly alternatives.

- Modify trip preferences through conversation.

- Receive tourism and mobility guidance.

The frontend supports live backend-assisted conversations and includes local demo functionality.

### 05 | Tourism Discovery

Explore a structured catalog of destinations across Amman:

- Historical and archaeological sites.

- Museums and cultural attractions.

- Cafes and restaurants.

- Shopping malls.

- Entertainment destinations.

- Local experiences.

The platform is designed for international visitors as well as residents looking to discover new places in their own city.

### 06 | Budget-Aware Planning

- User-defined travel budgets.

- Estimated transportation costs.

- Remaining budget calculations.

- Cost-conscious recommendations.

- Trip expense summaries.

Displayed transportation prices are simulated estimates, not official Jeeny fares.

### 07 | Weather-Aware Travel Guidance

Integrated weather information through Open-Meteo.

- Weather information retrieval.

- Weather-related travel warnings.

- Transportation recommendations influenced by weather conditions.

- Severe-weather notifications encouraging users to reconsider unsuitable journeys.

### 08 | Interactive Maps

Powered by Leaflet and OpenStreetMap.

- Interactive destination markers.

- Multi-stop route visualization.

- Geographic destination information.

- Route segment visualization.

- Map-based trip exploration.

### 09 | Personalized User Experience

- Arabic and English language support.

- Responsive web interface.

- Personalized travel preferences.

- Locally saved trips and preferences.

- Interactive destination cards.

- Trip summaries.

- Simulated ride-booking experience.

---

## System Architecture

```mermaid

flowchart TD

    U[User] --> F[Web Application]

    F --> D[Destination Discovery]

    F --> P[Smart Trip Planner]

    F --> C[Tourism Assistant]

    F --> M[Interactive Maps]

    D --> A[REST API]

    P --> A

    C --> A

    A --> B[FastAPI Backend on Replit]

    B --> T[Tourism Data]

    B --> R[Routing Services]

    B --> W[Open-Meteo Weather]

    B --> G[Conversational AI Services]

    M --> L[Leaflet]

    L --> O[OpenStreetMap]

    F --> S[Browser Local Storage]

    F --> X[Local Demo Data]

```

The architecture separates frontend presentation from backend services and includes local fallback mechanisms when selected live services are unavailable.

---

## Technology Stack

### Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)

![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

- HTML5

- CSS3

- JavaScript

- Fetch API

- Browser Local Storage

### Backend

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)

![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)

- Python

- FastAPI

- RESTful API architecture

- JSON data exchange

- Request validation and error handling

- CORS configuration

- API rate limiting

### APIs and External Services

| Technology | Purpose |

|---|---|

| Google Gemini API | Conversational AI integration |

| OpenRouteService (ORS) | Routing and route-related data |

| OpenStreetMap | Geographic map tiles |

| Leaflet.js | Interactive map visualization |

| Open-Meteo API | Weather information |

| REST API | Frontend-backend communication |

Gemini and OpenRouteService integrations are part of the project's service architecture. Their active operation depends on backend configuration and deployment availability.

### Development and Deployment

- Replit

- Git

- GitHub

- GitHub Pages

- Replit backend hosting

---

## API Endpoints

| Method | Endpoint | Purpose |

|---|---|---|

| GET | /jeeny-api/attractions | Retrieve tourism destinations |

| GET | /jeeny-api/weather | Retrieve weather information |

| POST | /jeeny-api/smart-route | Request transportation and route recommendations |

| POST | /jeeny-api/chat | Conversational tourism assistance |

The frontend communicates with the backend through HTTP requests and JSON responses.

---

## Data Engineering and Quality

Jeeny Explore uses a structured tourism catalog containing:

- Unique attraction identifiers.

- Arabic and English destination names.

- Destination categories.

- Geographic coordinates.

- District and location information.

- Entrance fees, when available.

- Opening hours, when available.

- Source references.

- Verification status.

- Routing readiness indicators.

The platform includes mechanisms for:

- Validating API responses.

- Checking catalog completeness.

- Handling unavailable data.

- Tracking information sources.

- Falling back to local demo data when live catalog retrieval fails.

Not all destinations have fully verified coordinates, pricing, or opening hours.

---

## How It Works

1. Discover destinations or interact with the tourism assistant.

2. Select the places you want to visit.

3. Set your budget, available time, and mobility preferences.

4. Evaluate transportation alternatives and route conditions.

5. Receive journey recommendations and estimated costs.

6. Visualize the trip on an interactive map.

7. Customize and save your exploration plan.

---

## Security and Reliability

- Server-side API integration architecture.

- Restricted CORS origins.

- API rate-limiting configuration.

- HTTP error handling.

- Response validation.

- Local demo fallback mechanisms.

- Separation between frontend configuration and backend services.

The project is a prototype and has not undergone a complete production security audit.

---

## Repository Structure

```text

Jeeny-Explore/

├── images/

├── catalog.js

├── config.js

├── index.html

├── live-data.js

├── script.js

├── style.css

├── .gitignore

└── README.md

```

This repository contains the web frontend and its backend connection configuration.

The backend is hosted separately on Replit.

---

## Getting Started

Clone the repository:

```bash

git clone https://github.com/WEST-TEAM-JO/Jeeny-Explore.git

cd Jeeny-Explore

```

Serve the frontend locally:

```bash

python -m http.server 5500 --bind 127.0.0.1

```

Open:

```text
http://127.0.0.1:5500

```

Live API functionality requires an available backend and compatible CORS configuration.

---

## Project Status

Jeeny Explore is an early-stage Minimum Viable Product (MVP).

The original prototype was developed within 48 hours during the Jeeny Micro-Mobility Hackathon, followed by additional development and refinements after the event.

The current version is not the final product.

Known areas for improvement include:

- Route visualization consistency.

- Destination coordinate verification.

- Live API availability.

- Transportation recommendation accuracy.

- Full live multimodal routing support.

- AI assistant reliability.

---

## Future Roadmap

- Improved AI-powered personalization.

- Enhanced multimodal route optimization.

- More accurate elevation and terrain analysis.

- Expanded and verified tourism datasets.

- Persistent user profiles and itinerary storage.

- Real-time transportation availability.

- Official transportation pricing and booking integrations.

- Tourism and local business partnerships.

- Expansion to additional cities across Jordan.

---

## Built During the Jeeny Micro-Mobility Hackathon

**Team WEST**

Jeeny Explore began as a 48-hour hackathon project, combining technology, tourism, artificial intelligence, and sustainable urban mobility.

Building the project on Replit provided a valuable experience in rapid prototyping, collaboration, problem-solving, API integration, and transforming an idea into a functional MVP.

---

## Our Vision

We envision a smarter way to explore Jordan, where transportation is not simply a service, but an integrated part of a personalized tourism experience.

Jeeny Explore explores the potential of intelligent mobility to contribute to Jordan's tourism sector and digital transformation.

---

## Disclaimer

Jeeny Explore is an independent hackathon prototype and is not an official Jeeny product.

Transportation prices are simulated estimates. Route recommendations do not guarantee road safety, vehicle availability, or actual transportation costs.

The platform is currently under development.

---
<p align="center">
<b>JEENY EXPLORE</b>
<br/>

  Explore Smarter. Move Better. Experience More.
<br/><br/>

  Developed by Team WEST | Jordan
</p>
 
