(function() {
    var _labelLeft;
    var _labelRight;
    var _labelData = { textTicketNumber: "LTS-00000", textName: "John Doe", textEmail: "JohnD@lehigh.edu" };
    var _printerName;
    var numcopiesLabel = -1;
    var numcopiesTag = -1;

    // updates label preview image
    // Generates label preview and updates corresponend <img> element
    // Note: this does not work in IE 6 & 7 because they don't support data urls
    // if you want previews in IE 6 & 7 you have to do it on the server side
    function updatePreview() {
        if (!_labelLeft)
            return;

        if (!_labelRight)
            return;

        try {
            var pngData = _labelLeft.render();
            var pngData2 = _labelRight.render();
            var labelImageLeft = document.getElementById('labelImageLeft');
            labelImageLeft.src = "data:image/png;base64," + pngData;

            var labelImageRight = document.getElementById('labelImageRight');
            labelImageRight.src = "data:image/png;base64," + pngData2;
        } catch (e) {
            alert("Error loading preview : \n" + e.message || e);
        }

    }

    // applies data to the label
    function applyDataToLabel(labelData) {
        _labelLeft.setObjectText("Text", labelData.textTicketNumber + "\n" + labelData.textName + "\n" + labelData.textEmail);
        _labelRight.setObjectText("Text", labelData.textTicketNumber + "\n" + labelData.textName);
    }


    // called when the document completly loaded
    function onload() {
        // loads all supported printers into an array
        function loadPrintersAsync() {
            var _printers = [];
            dymo.label.framework.getPrintersAsync().then(function (printers) {
                if (printers.length == 0) {
                    alert("No DYMO printers are installed. Install DYMO printers.");
                    return;
                }
                _printers = printers;

                // Use the first printer in the list
                for (var i = 0; i < printers.length; ++i) {
                    var printer = printers[i];
                    if (printer.printerType == "LabelWriterPrinter") {
                        _printerName = printer.name;
                        break;
                    }
                }
            }).thenCatch(function (e) {
                alert("Load Printers failed: " + e);;
                return;
            });
        };
        // prints the label
        printButton.onclick = function() {
            if (numcopiesLabel != -1 && numcopiesTag != -1){
                printLabel();
                printTag();
            }
        }

        // onload() initialization
        loadPrintersAsync();
        _labelLeft = dymo.label.framework.openLabelXml(leftPrinterData);
        _labelRight = dymo.label.framework.openLabelXml(rightPrinterData);
        applyDataToLabel(_labelData);
        updatePreview();
        handleKeys();

    };

    function handleKeys() {
        var labelTicketNumber = document.getElementById('labelTicketNumber');
        var labelName = document.getElementById('labelName');
        var labelEmail = document.getElementById('labelEmail');
        var numLabel = document.getElementById('num_labels');
        var numTags = document.getElementById('num_tags');
        if (!_labelLeft) {
            alert('Load label before entering text');
            return;
        }

        if (!_labelRight) {
            alert('Load label before entering text');
            return;
        }
        labelTicketNumber.onblur = function() {
            // set labelData
            if(labelTicketNumber.value != ""){
                _labelData.textTicketNumber = "LTS-" + labelTicketNumber.value;
                applyDataToLabel(_labelData);
                updatePreview();
            }
        }

        labelName.onblur = function() {
            // set labelData
            if(labelName.value != ""){
                _labelData.textName = labelName.value;
                applyDataToLabel(_labelData);
                updatePreview();
            }
        }

        labelEmail.onblur = function() {
            // set labelData
            if(labelEmail.value != ""){
                _labelData.textEmail = labelEmail.value + "@lehigh.edu";
                applyDataToLabel(_labelData);
                updatePreview();
            }
        }

        numLabel.onchange = function() {
            numcopiesLabel = numLabel.value;
        }

        numTags.onchange = function() {
            numcopiesTag = numTags.value;
        }
    }


    function printLabel() {
        try { 
            var printParams = {};
            if (!_labelLeft) {
                alert("Load label before printing");
                return;
            }
            
            if (!_labelRight) {
                alert('Load label before entering text');
                return;
            }
            printParams.twinTurboRoll = dymo.label.framework.TwinTurboRoll.Left;
            printParams.copies = numcopiesLabel;
            _labelLeft.print(_printerName, dymo.label.framework.createLabelWriterPrintParamsXml(printParams));
        } catch(e) {
            alert(e.message || e);
        }
    }

    function printTag() {
        try { 
            var printParams = {};
            if (!_labelLeft) {
                alert("Load label before printing");
                return;
            }

            if (!_labelRight) {
                alert('Load label before entering text');
                return;
            }
            printParams.twinTurboRoll = dymo.label.framework.TwinTurboRoll.Right;
            printParams.copies = numcopiesTag;
            _labelRight.print(_printerName, dymo.label.framework.createLabelWriterPrintParamsXml(printParams));
        } catch(e) {
		    alert(e.message || e);
	    }
    }

    function initTests() {
		if(dymo.label.framework.init) {
			//dymo.label.framework.trace = true;
			dymo.label.framework.init(onload);
		} else {
			onload();
		}
	}

    // register onload event
    if (window.addEventListener)
        window.addEventListener("load", initTests, false);
    else if (window.attachEvent)
        window.attachEvent("onload", initTests);
    else
        window.onload = initTests;

} ());
