const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const chain = new M.Chain();
    const events = [];
    chain.on('addModifier', () => events.push('before'));
    chain.on('afterAddModifier', () => events.push('after'));
    chain.add(new M.Range());
    return {expected: ['before', 'after'], actual: events,
        reproduced: JSON.stringify(events) !== '["before","after"]'};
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
