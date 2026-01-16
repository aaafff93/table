import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import type {ChartProps} from '../../types/types.ts';
import {dateFormatter} from '../../utils/helpers.ts';

export const Chart = ({data}: ChartProps) => {
    const options: Highcharts.Options = {
        title: {text: undefined},
        xAxis: {
            categories: data.map(p =>
                dateFormatter.format(new Date(p.date))
            ),
        },
        yAxis: {
            title: {text: undefined},
        },
        series: [
            {
                type: 'line',
                data: data.map(p => p.value),
                color: '#037d50',
                name: 'Сумма',
            },
        ],
        credits: {enabled: false},
        legend: {enabled: false},
    };

    return <HighchartsReact highcharts={Highcharts} options={options}/>;
};