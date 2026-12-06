# Campus Cafe Menu App

A beginner-friendly React Native / Expo implementation of the Campus Cafe assignment's Part A.

## Features
- Displays five cafe menu items with FlatList.
- Uses a reusable MenuCard component with name, price, details, and onPress props.
- Shows the fallback text `No details yet.` when details are missing.
- Adds tapped menu items to an order and displays item count and total price.
- Clear Order resets the count and total.

## Important
This is the Part A front-end assignment implementation. It does not connect to a database or implement login/cloud synchronization; discuss those choices separately in Part B.

## Run with Expo
Create/open an Expo Router project, place `app/index.js` and `components/MenuCard.js` in the matching folders, then run `npx expo start`.
