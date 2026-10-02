async function reproduce() {
    const originalFetch = window.fetch;
    let loads = 0;
    const c = new Highcharts.DataConnector.types.GoogleSheets({
        googleAPIKey: 'fixture', googleSpreadsheetKey: 'fixture',
        enablePolling: true, dataRefreshRate: 1
    });
    window.fetch = async () => {
        loads++;
        if (loads > 1) {
            c.options.enablePolling = false;
        }
        return new Response(JSON.stringify({values: [['A', 1]]}));
    };
    try {
        await c.load();
        const polling = c.polling;
        c.stopPolling();
        await new Promise(resolve => setTimeout(resolve, 1200));
        return {fixture: 'Local fetch response; no Google request',
            expectedPolling: true, actualPolling: polling,
            expectedLoadsAfterStop: 1, actualLoadsAfterStop: loads,
            reproduced: loads > 1};
    } finally {
        c.options.enablePolling = false;
        c.stopPolling();
        window.fetch = originalFetch;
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
