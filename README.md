# Canon PowerShot SX720 HS · RAW + JPEG

This project uses Canon Basic and an SD card to save the RAW frame that matches each JPEG on the **SX720 HS running firmware GM1.10A**. Trigger the script manually after each shot. Automatic capture is still a goal.

| Version | Status |
| --- | --- |
| [Test 01](teste01/) | The camera test recovered the bottom 2,172 of 3,950 rows (55%). |
| [Test 02](teste02/) | Revised read position and one file per activation. The converter passed synthetic tests on Node.js 24. Full-frame capture still needs verification on the camera. |

## Run Test 02

Download and extract the repository on your computer. Open [Abrir_primeiro.html](teste02/Abrir_primeiro.html) locally in Edge or Chrome for the instructions and offline converter.

**Experimental.** The script may freeze the camera. Fully charge the battery and back up a spare card with SCRIPT already enabled and at least 250 MB free. Do not install firmware or use these scripts on other models or firmware versions.

1. Keep [script.req](teste02/Cartao/script.req) in the root of the prepared card. Replace only [autotest.m](teste02/Cartao/autotest.m). Remove any FI2 files and extend.m from the card.
2. Choose P, 4:3, L and single-shot mode. Disable flash and digital zoom. Photograph a well-lit scene with distinctive details at the top and bottom.
3. Wait for the camera to save the JPEG and return to live view. Hold FUNC./SET, press the flash button on the right of the rear dial once, then release both.
4. Wait at least one minute and until card activity stops. Power off normally before removing the card. If the camera freezes, avoid repeating the test or interrupting a write.
5. Create a local `entrada/` directory in the project root. Copy the new RAW file (`R72001.RAW` through `R72005.RAW`), `R720.LOG` and the matching original JPEG from DCIM into it. RAW numbers count activations. Two activations may save the same shot.

## Check the capture

Run these commands from the project root with Node.js 22 or 24. No npm dependencies are required.

```sh
node ferramentas/testar.mjs
node ferramentas/analisar.mjs
```

The first command tests the converter with synthetic data. The second checks file size, duplicates and pixel continuity across three regions. An empty input folder gives a pending result.

Open the RAW file in the converter and compare it with the JPEG. Check the scene and framing for bands, repeated rows or misplaced sections. Even a **31,663,200-byte** file with a good score may show an earlier shot. Confirm the full image before exporting the experimental DNG, then check it in an independent reader.

**Privacy.** RAW files may contain residual memory data. Keep photos, ROM dumps, new logs and results off GitHub.

See the [test log](docs/progresso.md) for results and troubleshooting.
