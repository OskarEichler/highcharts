async function reproduce() {
    const OriginalObserver = window.MutationObserver;
    const records = [];
    window.MutationObserver = class extends OriginalObserver {
        constructor(callback) {
            super(callback);
            this.record = {target: null, disconnected: false};
            records.push(this.record);
        }
        observe(target, options) {
            this.record.target = target;
            return super.observe(target, options);
        }
        disconnect() {
            this.record.disconnected = true;
            return super.disconnect();
        }
    };
    try {
        const container = document.getElementById('container');
        const first = document.createElement('div');
        const second = document.createElement('div');
        container.append(first, second);
        const a = await Grid.grid(first, {data: {columns: {A: [1]}}}, true);
        const b = await Grid.grid(second, {data: {columns: {A: [2]}}}, true);
        const aRecord = records.find(r => r.target &&
            first.contains(r.target) && r.target.querySelector('.hcg-credits'));
        const bRecord = records.find(r => r.target &&
            second.contains(r.target) && r.target.querySelector('.hcg-credits'));
        a.destroy();
        const actual = {firstDisconnected: aRecord?.disconnected,
            secondDisconnected: bRecord?.disconnected};
        b.destroy();
        return {expected: {firstDisconnected: true, secondDisconnected: false},
            actual, reproduced: actual.firstDisconnected === false &&
                actual.secondDisconnected === true};
    } finally {
        window.MutationObserver = OriginalObserver;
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
