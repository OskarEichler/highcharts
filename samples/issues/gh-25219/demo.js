async function reproduce() {
    let pitch;
    const synthesis = window.speechSynthesis;
    const original = synthesis.speak;
    synthesis.speak = utterance => { pitch = utterance.pitch; };
    try {
        const speaker = new Highcharts.sonification.SonificationSpeaker({
            pitch: 1.5
        });
        speaker.say('Silent inspection', {pitch: 0});
        speaker.destroy();
    } finally {
        synthesis.speak = original;
    }
    return {expectedPitch: 0, actualPitch: pitch,
        note: 'Speech intercepted to avoid playing audio',
        reproduced: pitch === 1.5};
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
