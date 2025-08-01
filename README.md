#  Apify Integration Web App

This is a full-stack web application that allows users to authenticate with their Apify API key, view available actors, dynamically generate forms based on actor input schema, and run any selected actor with custom inputs.

---

##  Features

-  API key-based login
-  Fetches all actors from user's Apify account
-  Dynamically gets selected actor's input schema
-  Creates dynamic form based on that schema
-  Runs the actor using user input
-  Displays the actor's output (from dataset)

---

## Screenshots

![alt text](image.png)
## 🧪 Tested With

Tested successfully with this actor:
my~actor

---

## 🧰 Tech Stack

| Frontend |            |Backend |

| React|       |Node.js + Express |
| Inline CSS |         | Axios | 
                       | REST API Integration |

---

## ⚙️ Setup Instructions

### 1️⃣ Clone & Install
https://github.com/Sudhanshupandey21/Apify-Intregation-Web.git
cd Apify-Intregation-Web
## start backend
cd server
npm install
node index.js
Runs on: http://localhost:5000

## start frontend 
cd client
npm install
npm start
Runs on: http://localhost:3000

 ## How to use
1.Enter a valid Apify API key
2.Click Fetch Actors
3.Select any actor from dropdown
4.Fill the dynamic input form (based on actor's schema)
5.Click Run Actor
6.View actor’s output below


 ## Validation & Error Handling
Invalid API key alerts
Empty actor list
Schema fetch failures
Actor run failure
No dataset fallback message


Made by Sudhanshu Pandey for Apify Developer Assignment
Email: pandeyji7739256266@gmail.com
