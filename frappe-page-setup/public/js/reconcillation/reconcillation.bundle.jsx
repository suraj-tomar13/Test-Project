import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

class Reconcillation {
	constructor({ page, wrapper }) {
		this.page = page;
		this.wrapper = wrapper;
		this.root = null;
		this.init();
	}

	init() {
		try {
			// Set up page actions
			this.page.set_primary_action("Refresh Data", () => {
				this.refreshData();
			});

			this.page.add_action_icon("fa fa-download", () => {
				this.exportData();
			}, "Export Data");

			// Create React root and render app
			this.createReactApp();
		} catch (error) {
			console.error("Error initializing Reconcillation:", error);
			this.showError("Failed to initialize the reconcillation page.");
		}
	}

	createReactApp() {
		try {
			// Clear any existing content
			this.wrapper.innerHTML = '';
			
			// Create a container div for React
			const container = document.createElement('div');
			container.id = 'reconcillation-react-app';
			container.style.height = '100%';
			container.style.width = '100%';
			this.wrapper.appendChild(container);

			// Create React root and render
			this.root = createRoot(container);
			this.root.render(<App />);
		} catch (error) {
			console.error("Error creating React app:", error);
			this.showError("Failed to render the reconcillation interface.");
		}
	}

	refreshData() {
		try {
			frappe.msgprint("Refreshing reconcillation data...");
			// Force re-render the React component
			if (this.root) {
				this.root.render(<App key={Date.now()} />);
			}
		} catch (error) {
			console.error("Error refreshing data:", error);
			frappe.msgprint({
				title: "Error",
				message: "Failed to refresh data. Please check console for details.",
				indicator: "red"
			});
		}
	}

	exportData() {
		try {
			frappe.msgprint("Export functionality will be implemented here.");
			// You can add export logic here
		} catch (error) {
			console.error("Error exporting data:", error);
			frappe.msgprint({
				title: "Error", 
				message: "Failed to export data.",
				indicator: "red"
			});
		}
	}

	showError(message) {
		this.wrapper.innerHTML = `
			<div class="alert alert-danger" style="margin: 20px;">
				<h5>Error</h5>
				<p>${message}</p>
				<button class="btn btn-primary btn-sm" onclick="location.reload()">Reload Page</button>
			</div>
		`;
	}

	destroy() {
		if (this.root) {
			this.root.unmount();
			this.root = null;
		}
	}
}

// Ensure frappe.ui namespace exists
frappe.provide("frappe.ui");
frappe.ui.Reconcillation = Reconcillation;