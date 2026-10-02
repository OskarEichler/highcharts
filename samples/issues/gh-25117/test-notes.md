Click **Run reproduction** and compare the expected and actual values in the output.

Use public addPoint/destroy while an accessibility announcement is pending. Expected: both pending announcement and region-clear timers are canceled. Actual: both remain pending after destruction. The fixture cancels them afterward. I agree this is a narrow timing window; I have no real application impact to report.

This is a constructed source-audit example, not an application incident. Reload the page to repeat.
