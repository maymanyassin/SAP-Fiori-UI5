/*global QUnit*/

sap.ui.define([
	"mohamed/sap/com/project01/controller/Page01.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Page01 Controller");

	QUnit.test("I should test the Page01 controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
