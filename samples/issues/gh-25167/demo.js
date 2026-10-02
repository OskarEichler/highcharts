async function reproduce() {
    const c = new Highcharts.DataConnector.types.CSV();
    c.getTable().setColumns({A: ['X', 1], B: ['B', 2]});
    const html = new Highcharts.DataConverter.types.HTMLTable().export(c, {
        firstRowAsNames: true, useMultiLevelHeaders: true
    });
    const div = document.createElement('div');
    div.innerHTML = html;
    document.getElementById('container').appendChild(div);
    const rows = div.querySelectorAll('thead tr').length;
    return {expectedHeaderRows: 2, actualHeaderRows: rows,
        reproduced: rows === 1};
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
