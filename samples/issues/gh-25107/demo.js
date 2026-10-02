async function reproduce() {
    const originalFetch = window.fetch;
    const add = AbortSignal.prototype.addEventListener;
    const remove = AbortSignal.prototype.removeEventListener;
    const records = [];
    AbortSignal.prototype.addEventListener = function (type, callback, options) {
        if (type === 'abort') {
            records.push({signal: this, callback, removed: false});
        }
        return add.call(this, type, callback, options);
    };
    AbortSignal.prototype.removeEventListener = function (type, callback, options) {
        records.filter(r => r.signal === this && r.callback === callback)
            .forEach(r => { r.removed = true; });
        return remove.call(this, type, callback, options);
    };
    let completed = 0;
    window.fetch = async () => {
        completed++;
        return new Response(JSON.stringify({
            data: {A: [1]}, meta: {totalRowCount: 1}
        }), {headers: {'Content-Type': 'application/json'}});
    };
    let grid;
    try {
        grid = await Grid.grid('container', {
            data: {providerType: 'remote', dataSource: {
                urlTemplate: 'https://fixture.invalid/data',
                fetchTimeout: 30000
            }}
        }, true);
        const actual = records.map(r => ({removed: r.removed,
            aborted: r.signal.aborted}));
        return {fixture: 'Local fetch fixture; no remote request',
            completedRequests: completed, observedAbortListeners: actual,
            expected: 'Successful requests detach their abort forwarding listeners',
            reproduced: completed > 0 &&
                actual.some(r => !r.removed && !r.aborted)};
    } finally {
        if (grid) {
            grid.destroy();
        }
        window.fetch = originalFetch;
        AbortSignal.prototype.addEventListener = add;
        AbortSignal.prototype.removeEventListener = remove;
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
