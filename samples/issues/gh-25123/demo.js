const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const modifier = new M.Filter();
    const events = [];
    modifier.on('modify', () => events.push('modify'));
    modifier.on('afterModify', () => events.push('afterModify'));
    await modifier.modify(new T({columns: {x: [1]}}));
    return {expected: ['modify', 'afterModify'], actual: events,
        reproduced: events.length !== 2};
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
