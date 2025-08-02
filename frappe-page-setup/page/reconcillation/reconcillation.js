frappe.pages["reconcillation"].on_page_load = function (wrapper) {
	frappe.ui.make_app_page({
		parent: wrapper,
		title: __("Reconcillation"),
		single_column: true,
	});
};

frappe.pages["reconcillation"].on_page_show = function (wrapper) {
	let $parent = $(wrapper).find(".layout-main-section");
	$parent.empty();

	// Show loading indicator
	$parent.html('<div class="text-center" style="padding: 50px;"><i class="fa fa-spinner fa-spin"></i> Loading...</div>');

	frappe.require([
		"/assets/eximsecure/js/reconcillation/reconcillation.bundle.js",
		"/assets/eximsecure/css/ag-grid.css"
	]).then(() => {
		try {
			// Clear loading indicator
			$parent.empty();
			
			frappe.ui.reconcillation_app = new frappe.ui.Reconcillation({
				wrapper: $parent.get(0),
				page: wrapper.page,
			});
		} catch (error) {
			console.error("Error initializing Reconcillation app:", error);
			$parent.html('<div class="alert alert-danger">Error loading reconcillation page. Please refresh and try again.</div>');
		}
	}).catch((error) => {
		console.error("Error loading reconcillation bundle:", error);
		$parent.html('<div class="alert alert-danger">Error loading required files. Please check console for details.</div>');
	});
};