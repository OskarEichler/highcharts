Click **Run reproduction** and compare the expected and actual values in the output.

Destroy the first of two Grid Lite instances. Expected: only its credits observer disconnects. Actual: the second observer disconnects and the first does not. The wrapper observes native MutationObserver disconnect calls.

This is a constructed source-audit example, not an application incident. Reload the page to repeat.
