sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageBox, JSONModel) {
    "use strict";

    return Controller.extend("com.project.mini.miniproject.controller.main", {

        onInit: function () {

            var oModel = new JSONModel({
                employees: []
            });

            this.getView().setModel(oModel);

            this._startClock();
        },

        // Live Clock
        _startClock: function () {
            var oText = this.getView().byId("currentTime");

            setInterval(function () {
                var sTime = new Date().toLocaleString();
                oText.setText(sTime);
            }, 1000);
        },

onSendReminder: function () {

    var oView = this.getView();
    var oModel = oView.getModel();
    var aEmployees = oModel.getProperty("/employees");

    var sEmpId = oView.byId("empId").getValue();
    var sName = oView.byId("empName").getValue();
    var sEmail = oView.byId("empEmail").getValue();
    var sFromDate = oView.byId("fromDate").getValue();
    var sToDate = oView.byId("toDate").getValue();
    var sMessage = oView.byId("message").getValue();

    if (!sEmpId || !sName || !sEmail || !sFromDate || !sToDate) {
        sap.m.MessageBox.error("Please fill all required fields.");
        return;
    }

    var sTimeStamp = new Date().toLocaleString();

    // Construct Email Content
    var sSubject = "Time Sheet Reminder";
    var sBody =
        "Dear " + sName + ",\n\n" +
        "This is a reminder to complete your Time Sheet.\n\n" +
        "Period: " + sFromDate + " to " + sToDate + "\n\n" +
        "Message:\n" + sMessage + "\n\n" +
        "Regards,\nHR Team";

    // Gmail compose link
    var sGmailURL =
        "https://mail.google.com/mail/?view=cm&fs=1" +
        "&to=" + encodeURIComponent(sEmail) +
        "&su=" + encodeURIComponent(sSubject) +
        "&body=" + encodeURIComponent(sBody);

    // Open Gmail compose window
    window.open(sGmailURL, "_blank");

    // Add to table with SENT status
    var oReminder = {
        empId: sEmpId,
        name: sName,
        email: sEmail,
        fromDate: sFromDate,
        toDate: sToDate,
        time: sTimeStamp,
        status: "SENT"
    };

    aEmployees.push(oReminder);
    oModel.setProperty("/employees", aEmployees);

    sap.m.MessageToast.show("Gmail opened successfully!");

    // Clear form
    oView.byId("empId").setValue("");
    oView.byId("empName").setValue("");
    oView.byId("empEmail").setValue("");
    oView.byId("fromDate").setValue("");
    oView.byId("toDate").setValue("");
    oView.byId("message").setValue("");
}
    });
});
