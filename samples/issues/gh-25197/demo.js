async function reproduce() {
    const originalSet = window.setTimeout;
    const originalClear = window.clearTimeout;
    const pending = new Set();
    const fired = new Set();
    window.setTimeout = function (callback, delay, ...args) {
        const id = originalSet(() => {
            pending.delete(id);
            fired.add(id);
            callback(...args);
        }, delay);
        pending.add(id);
        return id;
    };
    window.clearTimeout = id => {
        pending.delete(id);
        return originalClear(id);
    };
    try {
        const chart = Highcharts.chart('container', {
            chart: {animation: false},
            sonification: {enabled: true, updateInterval: 1000},
            series: [{data: [1, 2]}]
        });
        await chart.sonification.audioContext.resume();
        chart.redraw();
        chart.redraw();
        const id = chart.sonification.scheduledUpdate;
        chart.destroy();
        const pendingAfterDestroy = pending.has(id);
        await new Promise(resolve => originalSet(resolve, 600));
        return {expected: 'Scheduled update canceled on destroy',
            pendingAfterDestroy, firedAfterDestroy: fired.has(id),
            note: 'Timer lifecycle only; does not claim a crash. No notes played.',
            reproduced: pendingAfterDestroy && fired.has(id)};
    } finally {
        window.setTimeout = originalSet;
        window.clearTimeout = originalClear;
        pending.forEach(id => originalClear(id));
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
