---
title: Device Importer
description: Preview and copy original iPhone photos and videos to a folder on your Apple silicon Mac over USB.
subtitle: Native macOS app
image: /images/apps/deviceimporter/seleccion-codex.png
translationKey: device-importer
release: device_importer
weight: 30
image_alt: Device Importer window with four sample files and two selected
flow:
  title: From iPhone to folder
  steps:
    - title: Connect
      text: Plug in your iPhone over USB, unlock it and tap Trust if prompted.
    - title: Preview and select
      text: Browse the catalog, preview a file and pick the originals you want to copy.
    - title: Copy and verify
      text: Choose a folder and import your selection or a batch. The app checks the size of each copy.
gallery:
  title: Inside the app
  caption: Captured in the native interface using a simulated phone and fictional photos. The current app interface is in Spanish.
  preview: Preview a photo before importing it.
  receipt: Two sample files copied and marked as verified.
---
### Installation

1. Download and extract the ZIP on an Apple silicon Mac running macOS 12 or later.
2. The archive contains **Deviice Importer.app**. Move it to **Applications**.
3. Open the app, connect an unlocked iPhone over USB and choose a destination folder before importing.

The preview build is ad-hoc signed and has not been notarized by Apple. Gatekeeper may block launching a copy downloaded from the web. The ZIP below is for testing.

### What gets copied

The app copies the files exposed by the iPhone, including formats such as HEIC, HEVC and MOV, and keeps the originals it receives. It avoids overwriting a file with the same name and marks a copy as verified after checking its file size.

Deletion is optional and asks for confirmation. If iCloud Photos is enabled, deleting an item from your iPhone can also remove it from iCloud and other devices using that library.
