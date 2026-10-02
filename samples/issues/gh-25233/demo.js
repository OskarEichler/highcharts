async function reproduce() {
    const actual = [];
    for (const allowMutatingData of [true, false]) {
        const sets = ['B', 'C', 'A'];
        const data = ['A', 'B', 'C'].map(id => ({sets: [id], value: 10}));
        data.push({sets, value: 1});
        const div = document.createElement('div');
        document.getElementById('container').appendChild(div);
        const chart = Highcharts.chart(div, {
            chart: {allowMutatingData}, series: [{type: 'venn', data}]
        });
        actual.push({allowMutatingData, sets: sets.slice()});
        chart.destroy();
    }
    return {expectedWhenMutationDisabled: ['B', 'C', 'A'], actual,
        reproduced: actual[1].sets.join(',') !== 'B,C,A'};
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
