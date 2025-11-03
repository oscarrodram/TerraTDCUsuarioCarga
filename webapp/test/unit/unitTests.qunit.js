/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"ztdcusuariocarga/ztdcusuariocarga/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
