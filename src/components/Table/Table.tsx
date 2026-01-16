import c from './Table.module.css'
import type {hasId, TableProps} from '../../types/types.ts';
import {Fragment, useState} from 'react';

export const Table = <T extends hasId>({
                                           columns,
                                           data,
                                           renderRow,
                                           renderExpandedRow
                                       }: TableProps<T>) => {
    const [expandedId, setExpandedId] = useState<number | null>(null);

    return (
        <table className={c.table}>
            <thead>
            <tr>
                {columns.map(col => (
                    <th key={col.key} scope='col'>
                        {col.title}
                    </th>
                ))}
            </tr>
            </thead>
            <tbody>
            {data.map(row => {
                const isExpanded = expandedId === row.id;
                return (
                    <Fragment key={row.id}>
                        <tr onClick={() =>
                            setExpandedId(isExpanded ? null : row.id)
                        }>
                            {renderRow(row)}
                        </tr>
                        {isExpanded && renderExpandedRow && (
                            <tr className={c.expandedRow}>
                                <td colSpan={columns.length}>
                                    <div className={c.expandedWrapper}>
                                        {renderExpandedRow(row)}
                                    </div>
                                </td>
                            </tr>
                        )}
                    </Fragment>
                );
            })}
            </tbody>
        </table>
    );
};