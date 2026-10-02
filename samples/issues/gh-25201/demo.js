async function reproduce() {
    const getContext = HTMLCanvasElement.prototype.getContext;
    const testCanvas = document.createElement('canvas');
    if (!getContext.call(testCanvas, 'webgl')) {
        return {setupError: 'A WebGL-capable browser is required'};
    }
    const originalSet = window.setTimeout;
    let oneMillisecondRetries = 0;
    const timerIds = [];
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return /webgl/.test(type) ? null : getContext.call(this, type, ...args);
    };
    window.setTimeout = function (callback, delay, ...args) {
        if (delay === 1 && ++oneMillisecondRetries > 8) {
            return 0;
        }
        const id = originalSet(callback, delay, ...args);
        timerIds.push(id);
        return id;
    };
    let chart;
    let creationError;
    try {
        try {
            chart = Highcharts.chart('container', {
                chart: {animation: false},
                series: [{boostThreshold: 1,
                    data: Array.from({length: 20}, (_, i) => i)}]
            });
        } catch (error) {
            creationError = String(error);
        }
        await new Promise(resolve => originalSet(resolve, 100));
        return {fixture: 'WebGL init fault injected AFTER Boost bundle loads',
            expected: 'Initialization failure terminates without retry chain',
            oneMillisecondRetries, creationError,
            safety: 'Retry chain capped at eight callbacks',
            reproduced: oneMillisecondRetries > 5};
    } finally {
        timerIds.forEach(id => clearTimeout(id));
        window.setTimeout = originalSet;
        HTMLCanvasElement.prototype.getContext = getContext;
        if (chart) {
            chart.destroy();
        }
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
