import React from 'react';
import { LineChart, SimpleBarChart } from '@carbon/charts-react';
import { DataTable, Table, TableHead, TableRow, TableHeader, TableBody, TableCell, TableContainer, TableToolbar, TableToolbarContent, TableToolbarSearch } from '@carbon/react';
import '@carbon/charts/styles.css';
import './RiskDashboard.scss';

const RiskDashboard = () => {
    // 1. Performance Trend Data (Line Chart)
    const performanceData = [
        { group: "Portfolio", date: "2024-01-01", value: 0 },
        { group: "Benchmark", date: "2024-01-01", value: 0 },
        { group: "Portfolio", date: "2024-02-01", value: 1.2 },
        { group: "Benchmark", date: "2024-02-01", value: 0.8 },
        { group: "Portfolio", date: "2024-03-01", value: 2.5 },
        { group: "Benchmark", date: "2024-03-01", value: 1.5 },
        { group: "Portfolio", date: "2024-04-01", value: 3.1 },
        { group: "Benchmark", date: "2024-04-01", value: 2.2 },
        { group: "Portfolio", date: "2024-05-01", value: 4.8 },
        { group: "Benchmark", date: "2024-05-01", value: 3.0 },
        { group: "Portfolio", date: "2024-06-01", value: 5.2 },
        { group: "Benchmark", date: "2024-06-01", value: 3.8 },
        { group: "Portfolio", date: "2024-07-01", value: 6.5 },
        { group: "Benchmark", date: "2024-07-01", value: 4.2 },
        { group: "Portfolio", date: "2024-08-01", value: 5.9 },
        { group: "Benchmark", date: "2024-08-01", value: 4.5 },
        { group: "Portfolio", date: "2024-09-01", value: 7.2 },
        { group: "Benchmark", date: "2024-09-01", value: 5.1 },
        { group: "Portfolio", date: "2024-10-01", value: 8.5 },
        { group: "Benchmark", date: "2024-10-01", value: 5.8 },
        { group: "Portfolio", date: "2024-11-01", value: 9.8 },
        { group: "Benchmark", date: "2024-11-01", value: 6.5 },
        { group: "Portfolio", date: "2024-12-01", value: 11.2 },
        { group: "Benchmark", date: "2024-12-01", value: 7.2 },
    ];

    const performanceOptions = {
        title: "Cumulative Performance (YTD)",
        axes: {
            bottom: {
                title: "Date",
                mapsTo: "date",
                scaleType: "time"
            },
            left: {
                mapsTo: "value",
                title: "Return (%)",
                scaleType: "linear"
            }
        },
        height: "300px",
        color: {
            scale: {
                "Portfolio": "#72A4C2", // EG Blue
                "Benchmark": "#8D8D8D"  // Gray
            }
        },
        toolbar: {
            enabled: false
        },
        theme: "g100" // Dark theme
    };

    // 2. Risk Decomposition Data (Bar Chart)
    const riskData = [
        { group: "Risk Factor", key: "Market", value: 8.5 },
        { group: "Risk Factor", key: "Sector", value: 2.1 },
        { group: "Risk Factor", key: "Style", value: 1.4 },
        { group: "Risk Factor", key: "Currency", value: 0.8 },
        { group: "Risk Factor", key: "Specific", value: 3.2 }
    ];

    const riskOptions = {
        title: "Risk Decomposition (Ex-Ante Vol)",
        axes: {
            left: {
                mapsTo: "key",
                scaleType: "labels"
            },
            bottom: {
                mapsTo: "value",
                title: "Contribution to Volatility (%)"
            }
        },
        height: "300px",
        color: {
            scale: {
                "Risk Factor": "#72A4C2"
            }
        },
        toolbar: {
            enabled: false
        },
        theme: "g100"
    };

    // 3. Active Exposures Data (Table)
    const exposureHeaders = [
        { key: 'sector', header: 'Sector' },
        { key: 'portfolio', header: 'Port %' },
        { key: 'benchmark', header: 'Bmk %' },
        { key: 'active', header: 'Active %' },
    ];

    const exposureRows = [
        { id: '1', sector: 'Technology', portfolio: '28.5', benchmark: '24.2', active: '+4.3' },
        { id: '2', sector: 'Financials', portfolio: '12.1', benchmark: '14.5', active: '-2.4' },
        { id: '3', sector: 'Healthcare', portfolio: '15.2', benchmark: '13.8', active: '+1.4' },
        { id: '4', sector: 'Consumer Disc.', portfolio: '10.8', benchmark: '11.2', active: '-0.4' },
        { id: '5', sector: 'Industrials', portfolio: '9.5', benchmark: '8.9', active: '+0.6' },
    ];

    // 4. Trailing Performance Data (Table)
    const trailingHeaders = [
        { key: 'metric', header: 'Metric' },
        { key: 'm1', header: '1 Month' },
        { key: 'm3', header: '3 Months' },
        { key: 'ytd', header: 'YTD' },
        { key: 'y1', header: '1 Year' },
    ];

    const trailingRows = [
        { id: '1', metric: 'Portfolio Return', m1: '1.4%', m3: '4.7%', ytd: '11.2%', y1: '14.5%' },
        { id: '2', metric: 'Benchmark Return', m1: '0.9%', m3: '3.2%', ytd: '7.2%', y1: '9.8%' },
        { id: '3', metric: 'Active Return', m1: '+0.5%', m3: '+1.5%', ytd: '+4.0%', y1: '+4.7%' },
    ];

    return (
        <div className="risk-dashboard">
            <div className="dashboard-header">
                <h3>Portfolio Risk Analytics</h3>
                <span className="last-updated">Last Updated: Today, 09:30 AM</span>
            </div>

            <div className="dashboard-grid">
                {/* Top Row: Performance Chart & Risk Chart */}
                <div className="chart-card performance-chart">
                    <LineChart data={performanceData} options={performanceOptions} />
                </div>
                <div className="chart-card risk-chart">
                    <SimpleBarChart data={riskData} options={riskOptions} />
                </div>

                {/* Bottom Row: Trailing Performance & Active Exposures */}
                <div className="table-card trailing-table">
                    <h4>Trailing Performance</h4>
                    <DataTable rows={trailingRows} headers={trailingHeaders}>
                        {({ rows, headers, getHeaderProps, getRowProps }) => (
                            <TableContainer>
                                <Table size="sm">
                                    <TableHead>
                                        <TableRow>
                                            {headers.map((header) => (
                                                <TableHeader {...getHeaderProps({ header })}>
                                                    {header.header}
                                                </TableHeader>
                                            ))}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {rows.map((row) => (
                                            <TableRow {...getRowProps({ row })}>
                                                {row.cells.map((cell) => (
                                                    <TableCell key={cell.id}>{cell.value}</TableCell>
                                                ))}
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}
                    </DataTable>
                </div>

                <div className="table-card exposure-table">
                    <h4>Active Sector Exposures</h4>
                    <DataTable rows={exposureRows} headers={exposureHeaders}>
                        {({ rows, headers, getHeaderProps, getRowProps }) => (
                            <TableContainer>
                                <Table size="sm">
                                    <TableHead>
                                        <TableRow>
                                            {headers.map((header) => (
                                                <TableHeader {...getHeaderProps({ header })}>
                                                    {header.header}
                                                </TableHeader>
                                            ))}
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {rows.map((row) => (
                                            <TableRow {...getRowProps({ row })}>
                                                {row.cells.map((cell) => (
                                                    <TableCell key={cell.id} className={cell.info.header === 'active' ? (cell.value.includes('+') ? 'positive-val' : 'negative-val') : ''}>
                                                        {cell.value}
                                                    </TableCell>
                                                ))}
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}
                    </DataTable>
                </div>
            </div>
        </div>
    );
};

export default RiskDashboard;
