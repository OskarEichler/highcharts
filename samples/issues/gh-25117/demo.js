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
            accessibility: {announceNewData: {enabled: true,
                minAnnounceInterval: 1000,
                announcementFormatter: () => 'New data'}},
            series: [{data: [1, 2]}]
        });
        chart.series[0].addPoint(3);
        await new Promise(resolve => originalSet(resolve, 40));
        const announcer = chart.accessibility.components.series.newDataAnnouncer;
        const clearTimer = announcer.announcer.clearAnnouncementRegionTimer;
        chart.series[0].addPoint(4);
        const announcementTimer = announcer.queuedAnnouncementTimer;
        chart.destroy();
        const actual = {
            announcementPending: pending.has(announcementTimer),
            regionClearPending: pending.has(clearTimer)
        };
        return {expected: 'Both timers canceled on destroy', actual,
            note: 'Private timer IDs observed only; trigger is public addPoint/destroy',
            reproduced: actual.announcementPending && actual.regionClearPending};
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
