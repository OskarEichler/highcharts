const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const original = new T({columns: {x: [1, 2], y: [3, 4]}});
    await new M.Invert().modify(original);
    const input = original.getModified();
    const before = input.getColumnIds();
    await new M.Invert().modify(input);
    const after = input.getColumnIds();
    return {expected: before, actual: after,
        reproduced: JSON.stringify(before) !== JSON.stringify(after)};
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
