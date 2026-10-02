async function reproduce() {
    const originalFetch = window.fetch;
    const urls = [];
    window.fetch = async url => {
        urls.push(String(url));
        return new Response(JSON.stringify({values: [['A', 1]]}));
    };
    try {
        for (const endRow of [5, 0]) {
            const c = new Highcharts.DataConnector.types.GoogleSheets({
                googleAPIKey: 'fixture', googleSpreadsheetKey: 'fixture',
                startRow: 0, endRow
            });
            await c.load();
        }
    } finally {
        window.fetch = originalFetch;
    }
    const actual = urls.map(url => decodeURIComponent(new URL(url).pathname)
        .split('/values/')[1]);
    return {fixture: 'Local fetch response; no Google request or credentials',
        expected: ['A1:Z6', 'A1:Z1'], actual,
        reproduced: actual[0] !== 'A1:Z6' && actual[1] !== 'A1:Z1'};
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
