Click **Run reproduction** and compare the expected and actual values in the output.

This is bounded fault injection, not a naturally observed browser failure: after Boost loads, make WebGL initialization return no context. Expected: initialization failure terminates without a retry chain. Actual: repeated 1 ms retries are requested (9 requests observed). The fixture permits only eight callbacks and cleans up.

This is a constructed source-audit example, not an application incident. Reload the page to repeat.
