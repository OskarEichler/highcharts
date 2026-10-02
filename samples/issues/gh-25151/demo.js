const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const first = new T();
    first.setColumns({long: [1, 2, 3], short: [4]});
    const second = new T();
    second.setColumns({short: [4], long: [1, 2, 3]});
    const actual = [first.getRowCount(), second.getRowCount()];
    return {expected: [3, 3], actual,
        first: first.getColumns(), second: second.getColumns(),
        reproduced: actual[0] !== actual[1]};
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
