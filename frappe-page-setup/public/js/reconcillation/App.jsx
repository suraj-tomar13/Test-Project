import React, { useEffect, useState, useMemo } from "react";
import { AgGridReact } from "ag-grid-react";

export const App = () => {
	const [rowData, setRowData] = useState([]);
	const [gridApi, setGridApi] = useState(null);
	const [loading, setLoading] = useState(true);

	// Memoize column definitions to prevent unnecessary re-renders
	const columnDefs = useMemo(() => [
		{ 
			field: "name", 
			headerName: "Name", 
			sortable: true, 
			filter: true,
			width: 200,
			resizable: true
		},
		{ 
			field: "email", 
			headerName: "Email", 
			sortable: true, 
			filter: true,
			width: 250,
			resizable: true
		},
		{ 
			field: "city", 
			headerName: "City", 
			sortable: true, 
			filter: true,
			width: 150,
			resizable: true
		},
	], []);

	// Default column definition
	const defaultColDef = useMemo(() => ({
		sortable: true,
		filter: true,
		resizable: true,
		minWidth: 100,
	}), []);

	// Grid options
	const gridOptions = useMemo(() => ({
		enableRangeSelection: true,
		animateRows: true,
		pagination: true,
		paginationPageSize: 50,
		suppressRowClickSelection: false,
		rowSelection: 'multiple',
	}), []);

	useEffect(() => {
		// Simulate data loading
		setTimeout(() => {
			setRowData([
				{ name: "Suraj", email: "suraj@example.com", city: "Delhi" },
				{ name: "Amit", email: "amit@example.com", city: "Mumbai" },
				{ name: "Priya", email: "priya@example.com", city: "Bangalore" },
				{ name: "Rahul", email: "rahul@example.com", city: "Chennai" },
				{ name: "Anita", email: "anita@example.com", city: "Kolkata" },
			]);
			setLoading(false);
		}, 1000);
	}, []);

	const onGridReady = (params) => {
		setGridApi(params.api);
		params.api.sizeColumnsToFit();
	};

	const onFirstDataRendered = (params) => {
		params.api.sizeColumnsToFit();
	};

	if (loading) {
		return (
			<div style={{ 
				height: "400px", 
				display: "flex", 
				alignItems: "center", 
				justifyContent: "center" 
			}}>
				<div>Loading data...</div>
			</div>
		);
	}

	return (
		<div style={{ 
			height: "calc(100vh - 150px)", 
			width: "100%", 
			padding: "10px",
			backgroundColor: "#f8f9fa"
		}}>
			<div style={{ marginBottom: "10px" }}>
				<h4>Reconcillation Data</h4>
				<p>Total Records: {rowData.length}</p>
			</div>
			<div 
				className="ag-theme-alpine" 
				style={{ 
					height: "calc(100% - 80px)", 
					width: "100%",
					border: "1px solid #ddd",
					borderRadius: "4px"
				}}
			>
				<AgGridReact
					rowData={rowData}
					columnDefs={columnDefs}
					defaultColDef={defaultColDef}
					gridOptions={gridOptions}
					onGridReady={onGridReady}
					onFirstDataRendered={onFirstDataRendered}
					domLayout="normal"
					suppressMenuHide={true}
					enableBrowserTooltips={true}
				/>
			</div>
		</div>
	);
};