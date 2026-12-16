# Test log · Canon SX720 HS

[Back to the guide](../README.md)

## Test 01 · Partial recovery

The first activation created two files. The next two attempts stopped because both filenames already existed. Only the first file yielded part of the scene after an alignment correction. The original Test 01 converter does not apply that correction.

The original test report records that LibRaw opened the partial DNG. The top of the photo is still missing. Reproducing this result requires private data excluded from this repository.

## Test 02 · Camera verification pending

The [current script](../teste02/Cartao/autotest.m) changes the starting position and selects the first available filename out of five. The [converter](../teste02/Abrir_primeiro.html) checks the top, middle and bottom separately. Color calibration and cropping remain provisional.

| Symptom | What to check |
| --- | --- |
| No log | Check how you triggered the script and prepared the card. |
| Model mismatch or Version mismatch | Stop and verify the camera model and firmware. |
| SD open error or SD write error | Check free space and write access. |
| 5 files - stop | Back up all five files before freeing the filenames. |
| Inconclusive image | Try a well-lit scene with visible texture. Keep the detection thresholds unchanged. |
| Duplicate RAW | Check whether you took another shot between activations. |

## Before automating capture

- [x] Test the converter with a synthetic image and noise on Node.js 24.
- [ ] Match RAW files to JPEGs for two distinct scenes.
- [ ] Repeat with consecutive shots and after restarting the camera.
- [ ] Open the DNG in an independent reader and compare sample values and framing.

The local analysis found no new captures. Computer tests alone cannot verify camera behavior.
