async function reproduce() {
    const context = new AudioContext();
    const original = AudioParam.prototype.setTargetAtTime;
    const scheduled = [];
    AudioParam.prototype.setTargetAtTime = function (value, ...args) {
        scheduled.push({param: this, value});
        return original.call(this, value, ...args);
    };
    try {
        const patch = new Highcharts.sonification.SynthPatch(context, {
            oscillators: [{type: 'sine', lowpass: {
                frequency: 1000, frequencyPitchTrackingMultiplier: 0
            }}]
        });
        patch.startSilently();
        patch.playFreqAtTime(0, 1000, 100);
        const param = patch.oscillators[0].lowpassNode.frequency;
        const actual = scheduled.filter(item => item.param === param)
            .map(item => item.value);
        patch.stop();
        return {expectedFrequency: (-0.2414 * Math.log(1000) + 3.5 / 1.8) * 1000,
            actual, note: 'Native audio scheduling observed; output disconnected',
            reproduced: actual.includes(1000)};
    } finally {
        AudioParam.prototype.setTargetAtTime = original;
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
