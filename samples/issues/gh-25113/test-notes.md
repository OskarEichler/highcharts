Click **Run reproduction** and compare the expected and actual values in the output.

Mount a connected HTML component in a normal GUI layout, mutate a table cell, then immediately destroy the component. Expected: no pending tableChanged callback invokes component.emit after destruction. Actual: one invocation occurs. Instrumentation observes emit calls only; it does not claim delivery to removed listeners.

This is a constructed source-audit example, not an application incident. Reload the page to repeat.
