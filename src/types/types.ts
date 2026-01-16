import type {ReactNode} from 'react';

interface Columns {
    key: string;
    title: string;
}

export interface TableProps<T> {
    columns: Columns[];
    data: T[];
    renderRow: (row: T) => ReactNode;
    renderExpandedRow?: (row: T) => ReactNode;
}

export interface TableRowProps {
    rowTitle: string;
    data: {
        today: number;
        yesterday: number;
        weekday: number;
        diff: {
            yesterday?: number;
            weekday?: number;
        }
    };
}

export interface ChartProps {
    data: { date: string; value: number }[];
}

export interface hasId {
    id: number;
}