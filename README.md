# RageMP Player Info Window

This project contains a RageMP server with a player info window.

## Structure

- `src` folder with client-side TypeScript code
- `ui` folder with a React-based CEF window using tailwind

Both of these folders will put their compiled files in `client_packages`.

## Events

- `ui:toggleMarker` - Toggles the marker at the player's position
- `ui:postPosition` - Posts the player's position to the chat
- `ui:close` - Closes the UI

## Installation

Running `npm install` will install the dependencies for both the client and the CEF window.

## Starting the server

Running `npm run dev` will compile the client and CEF code, after that it will start the server.

## Ingame

Press F6 to open the UI. A small window will pop up with the player's information.
There are three buttons:

- `Post Position to Chat` - Posts the player's position to the chat
- `Toggle Marker` - Toggles the marker at the player's position (marker updates when the player moves)
- `Close` - Closes the UI
