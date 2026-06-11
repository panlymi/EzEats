# EZ Eats Campus Meal App

EZ Eats is a static front-end prototype for an ENT600 campus food ordering concept. It presents a mobile-style web app for cafeteria discovery, meal pre-ordering, weekly meal planning, calorie tracking, rewards, runner delivery jobs, order history, inbox updates, profile, and settings.

Live demo: https://ez-eats-ent600.vercel.app/

## Features

- Campus cafeteria directory with ratings, crowd status, distance, search, and cafeteria images.
- Meal pre-order flow with meal selection, pickup date/time, quantity, payment method, receipt, and order status.
- Weekly meal plan dashboard with calorie target, budget, estimated spend, and AI-style meal suggestions.
- Daily calorie and health tracker view with calories, macros, steps, distance, and burned calories.
- Reward points page with redemption options.
- Runner program hub with delivery jobs, routes, walking time, and points.
- Student profile, inbox, settings, order history, and campus catering request screens.

## How To Run Locally

Open `index.html` in a browser. No installation, build step, or package manager is required.

## Demo Flow

1. Start on the home screen and select `Order Your Meal Now`.
2. Choose a meal, review nutrition, select pickup details, choose payment, and place the preorder.
3. Review the receipt and order status.
4. Open `History` to see spending, calories, reward points, and previous orders.
5. Try `Campus Cafeteria`, `Weekly Meal Plan`, `Daily Calorie`, `Rewards`, and `Runner Program` from the home screen.

## Project Structure

- `index.html` - app screens and static markup.
- `styles.css` - responsive mobile app styling.
- `app.js` - navigation, mock data, rendering, preorder flow, history, inbox, weekly plan, and runner interactions.
- `gambers ent/` - cafeteria and design reference images.
- Image files in the project root - food, logo, favicon, and interface assets used by the prototype.

## Deployment

The app is deployed as a static site on Vercel. After changing files, redeploy the project or push to the connected GitHub repository, depending on the Vercel project settings.

## License

This project is licensed under the MIT License. See `LICENSE` for details.
