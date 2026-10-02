Click **Run reproduction** and compare the expected and actual values in the output.

Enable polling, perform the initial load, then call stopPolling(). Expected: polling state is true while active and no further loads after stop. Actual: the state is already false and a second load runs after stop. Responses and timing are bounded local fixtures; no Google request is sent, and remaining polling is cleaned up.

This is a constructed source-audit example, not an application incident. Reload the page to repeat.
