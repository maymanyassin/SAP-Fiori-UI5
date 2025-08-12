sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("mohamed.sap.com.project01.controller.Page02", {
        onInit() {
        },
        onEmployeeData(){
            this.getOwnerComponent().getRouter().navTo("RoutePage03");
            },
        onEmployeeAttendance(){
            this.getOwnerComponent().getRouter().navTo("RoutePage04");
            },
        onEmployeeSalary(){
            this.getOwnerComponent().getRouter().navTo("RoutePage05");
            }
   
        

    });
});