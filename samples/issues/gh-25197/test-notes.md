Click **Run reproduction** and compare the expected and actual values in the output.

Schedule a sonification update, then destroy the chart. Expected: the pending update is canceled. Actual: the timer survives and the instrumented update callback runs after destruction. This demonstrates timer lifecycle only, not a crash; no notes are played.

This is a constructed source-audit example, not an application incident. Reload the page to repeat.
