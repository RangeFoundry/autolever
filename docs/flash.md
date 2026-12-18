---
description: "Flash the AutoLever StamPLC firmware, set the sensors and test at low pressure."
hide_table_of_contents: true
---

import SafetyShort from './_snippets/safety-short.md'

# Flash and test

<div className="step-label">Build step 4 of 4</div>

:::danger[Safety]

<SafetyShort />

The full warning is on the [introduction page](index.md).

:::

Run the commands in `firmware/`, with the StamPLC on USB-C.

1. Flash the bench image:

    ```sh
    pio run -e bench -t upload
    ```

    It shows BENCH and all eight inputs live, and A, B and C toggle relays 1, 2 and 3. All relays switch off by themselves once one has been on for 10 s, and while input 3 or 4 is off.

2. Set the sensors with air disconnected: POWER on, move the rod by hand.
3. Flash the press firmware:

    ```sh
    pio run -e stamplc -t upload
    ```

4. Test with air at 2 bar using JOG before trying START.

Later firmware updates go over Wi-Fi: see [Update it](index.md#update-it).
