async function reproduce() {
    const context = new AudioContext();
    const actual = [];
    try {
        for (const multiplier of [0, 0.000001]) {
            const patch = new Highcharts.sonification.SynthPatch(context, {
                oscillators: [{type: 'sine',
                    volumePitchTrackingMultiplier: multiplier}]
            });
            patch.startSilently();
            patch.playFreqAtTime(0, 1000, 100);
            actual.push({multiplier, trackingNodePresent:
                Boolean(patch.oscillators[0].volTrackingNode)});
            patch.stop();
        }
        return {expected: 'Tracking stage present for both multipliers', actual,
            note: 'Native audio graph observed; output not connected to speakers',
            reproduced: !actual[0].trackingNodePresent &&
                actual[1].trackingNodePresent};
    } finally {
        await context.close();
    }
}

document.getElementById('run').onclick = async function () {
    this.disabled = true;
    try {
        window.reproResult = await reproduce();
    } catch (error) {
        window.reproResult = {setupError: String(error)};
    }
    document.getElementById('result').textContent =
        JSON.stringify(window.reproResult, null, 2);
};
