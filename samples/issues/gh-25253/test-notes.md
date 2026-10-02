Click **Run reproduction** and compare the expected and actual values in the output.

Start the native audio graph through public startSilently(), then compare zero and tiny positive volumePitchTrackingMultiplier. Expected: a tracking stage exists for both. Actual: zero creates no tracking node, while 0.000001 does. Output is disconnected from speakers and resources are cleaned up.

This is a constructed source-audit example, not an application incident. Reload the page to repeat.
