Click **Run reproduction** and compare the expected and actual values in the output.

Complete two data-source fetches using the local mocked response. Expected: successful requests detach their abort-forwarding listeners. Actual: both completed requests retain them. No remote service or credentials are used; this observes listener cleanup, not a measured application memory leak.

This is a constructed source-audit example, not an application incident. Reload the page to repeat.
