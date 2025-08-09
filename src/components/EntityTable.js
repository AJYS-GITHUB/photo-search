import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import EntityPagination from "./EntityPagination";
const EntityTable = ({ rows, cols, pagination }) => {
    return (
        <div className="overflow-x-auto">
            <Table>
                <TableHead>
                    <TableRow>
                        {cols.map((col, index) => {
                            return (
                                <TableHeadCell align={col.align || 'left'} key={col.key}>{col.name}</TableHeadCell>
                            );
                        })}
                    </TableRow>
                </TableHead>
                <TableBody className="divide-y">
                    {rows.map((row, rowIndex) => {
                        const classes ="dark:border-gray-700 dark:bg-gray-800";
                        let styles = {};
                        if(row.attended){
                            styles = {backgroundColor: '#b7cc9f'}
                        }                        
                        return (
                            <TableRow key={rowIndex} clearTheme={true} className={classes} style={styles}>
                                {cols.map(col => {
                                    if (!col.render) {
                                        return (<TableCell align={col.align || 'left'} key={`${col.key}-${row.id}`} >{row[col.key]}</TableCell>)
                                    } else if (col.render) {
                                        return (<TableCell align={col.align || 'left'} key={`${col.key}-${row.id}`}>{col.render(row)}</TableCell>)
                                    }
                                })}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
            <EntityPagination page={pagination.page} totalPages={pagination.totalPages} itemsPerPage={pagination.itemsPerPage} totalItems={pagination.totalItems} />
        </div>
    );
}
export default EntityTable;