import {Table} from './components/Table/Table.tsx';
import {dataMock} from './data/api.ts';
import {TableRow} from './components/TableRow/TableRow.tsx';
import {Chart} from './components/Chart/Chart.tsx';
import {columns} from './utils/constants.ts';

function App() {

    return (
        <>
            <Table
                columns={columns}
                data={dataMock}
                renderRow={row =>
                    <TableRow
                        rowTitle={row.name}
                        data={row.summary}
                    />
                }
                renderExpandedRow={(row) => (
                    <div style={{ width: '100%', overflow: 'hidden' }}>
                        <Chart data={row.timeseries}/>
                    </div>
                )}
            />
        </>
    )
}

export default App
