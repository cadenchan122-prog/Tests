name: Render Video
on:
  workflow_dispatch:

jobs:
  render:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: my-video
    steps:
      - name: Check out repository
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Install dependencies
        run: npm ci

      - name: Render MP4
        run: npx remotion render MyComp out/video.mp4

      - name: Upload video
        uses: actions/upload-artifact@v4
        with:
          name: rendered-video
          path: my-video/out/video.mp4
