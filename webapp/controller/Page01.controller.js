sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("mohamed.sap.com.project01.controller.Page01", {
        onInit() {

        },
          

onSubmit(){
        var sUser = this.byId("int1").getValue();
        var sPass = this.byId("int2").getValue();
        if (sUser == "admin" && sPass == "12345") 
            {
        
            this.getOwnerComponent().getRouter().navTo("RoutePage02");
            }
        }


    });
});