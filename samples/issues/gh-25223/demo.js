async function reproduce() {
    const chart = Highcharts.chart('container', {
        accessibility: {point: {
            valuePrefix: 'chart-', valueSuffix: '-chart'
        }},
        series: [{type: 'column', data: [2], accessibility: {point: {
            valuePrefix: 'series-', valueSuffix: '-series'
        }}}]
    });
    const actual = chart.series[0].points[0].graphic.element
        .getAttribute('aria-label');
    return {expected: 'series-2-series', actual,
        reproduced: actual.includes('chart-2-chart')};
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
