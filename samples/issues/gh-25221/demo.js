async function reproduce() {
    const chart = Highcharts.chart('container', {
        accessibility: {point: {valueDecimals: 0}},
        tooltip: {valueDecimals: 2},
        series: [{type: 'column', data: [1.23]}]
    });
    const actual = chart.series[0].points[0].graphic.element
        .getAttribute('aria-label');
    return {expected: 'Integer value 1, not 1.23', actual,
        reproduced: actual.includes('1.23')};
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
