import type {TableRowProps} from '../../types/types.ts';
import c from './TableRow.module.css';
import {getDiffType} from '../../utils/helpers.ts';

export const TableRow = ({
                             rowTitle,
                             data
                         }: TableRowProps) => {
    const diffYesterday = data.diff?.yesterday;
    const diffTypeYesterday = getDiffType(diffYesterday);
    const diffWeekday = data.diff?.weekday;
    const diffTypeWeekday = getDiffType(diffWeekday);

    return (
        <>
            <td>{rowTitle}</td>
            <td>{data.today}</td>
            <td className={c[diffTypeYesterday]}>
                <div className={c.cell}>
                    <div>
                        {data.yesterday}
                    </div>
                    {diffYesterday !== undefined && (
                        <div data-diff={diffTypeYesterday} className={c.diff}>
                            {diffYesterday}%
                        </div>
                    )}
                </div>
            </td>
            <td className={c[diffTypeWeekday]}>
                {data.weekday}
            </td>
        </>
    );
};
