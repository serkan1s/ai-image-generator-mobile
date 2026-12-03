# AI Image Generator — Mobile

A React Native application prototype for creating images from text prompts using a separate OpenAI-powered Express API.

## Features

- Text prompt input and image generation request.
- Loading indicator and image preview.
- Configurable API endpoint and basic error feedback.

## Demo

[Open the web demo](https://serkan1s.github.io/ai-image-generator-mobile/) (available after successful Pages deployment).

The portfolio demo displays a fixed illustrative sample image, regardless of the prompt. It does not perform live AI generation, and requires no API key. This limitation is labeled in the interface.

## Screenshots

Captured from the running offline web demo.

<img src="screenshots/prompt.png" width="220" alt="Prompt screen"> <img src="screenshots/preview.png" width="220" alt="Static image preview">

## Stack

React Native 0.71, React 18, Expo SDK 48 and JavaScript.

## Local development

Use a compatible legacy Expo environment:

```sh
npm ci --legacy-peer-deps
npm start
```

To connect the original API integration, set `expo.extra.apiUrl` in `app.json` to a reachable backend address. See [AI Image Generator Server](https://github.com/serkan1s/ai-image-generator-server). Do not embed API credentials in the client. Current API and native-device compatibility have not been verified.

## History

The original Git history is preserved. The offline demonstration mode, portfolio documentation and deployment automation were added later.
