// Use the dymo printer software to get data like the ones below
var leftPrinterData = '<?xml version="1.0" encoding="utf-8"?>\
<DieCutLabel Version="8.0" Units="twips">\
    <PaperOrientation>Landscape</PaperOrientation>\
    <Id>ReturnAddress</Id>\
    <PaperName>30330 Return Address</PaperName>\
    <DrawCommands>\
        <RoundRectangle X="0" Y="0" Width="1080" Height="2880" Rx="180" Ry="180" />\
    </DrawCommands>\
    <ObjectInfo>\
        <AddressObject>\
            <Name>Text</Name>\
            <ForeColor Alpha="255" Red="0" Green="0" Blue="0" />\
            <BackColor Alpha="0" Red="255" Green="255" Blue="255" />\
            <LinkedObjectName></LinkedObjectName>\
            <Rotation>Rotation0</Rotation>\
            <IsMirrored>False</IsMirrored>\
            <IsVariable>True</IsVariable>\
            <HorizontalAlignment>Center</HorizontalAlignment>\
            <VerticalAlignment>Middle</VerticalAlignment>\
            <TextFitMode>ShrinkToFit</TextFitMode>\
            <UseFullFontHeight>True</UseFullFontHeight>\
            <Verticalized>False</Verticalized>\
            <StyledText>\
                <Element>\
                    <String>TicketNum</String>\
                    <Attributes>\
                        <Font Family="Arial" Size="22" Bold="True" Italic="False" Underline="False" Strikeout="False" />\
                        <ForeColor Alpha="255" Red="0" Green="0" Blue="0" />\
                    </Attributes>\
                </Element>\
                <Element>\
                    <String>Name\
                            Email</String>\
                    <Attributes>\
                        <Font Family="Arial" Size="14" Bold="False" Italic="False" Underline="False" Strikeout="False" />\
                        <ForeColor Alpha="255" Red="0" Green="0" Blue="0" />\
                    </Attributes>\
                </Element>\
            </StyledText>\
            <ShowBarcodeFor9DigitZipOnly>False</ShowBarcodeFor9DigitZipOnly>\
            <BarcodePosition>Suppress</BarcodePosition>\
            <LineFonts>\
                <Font Family="Arial" Size="22" Bold="True" Italic="False" Underline="False" Strikeout="False" />\
                <Font Family="Arial" Size="14" Bold="False" Italic="False" Underline="False" Strikeout="False" />\
                <Font Family="Arial" Size="14" Bold="False" Italic="False" Underline="False" Strikeout="False" />\
            </LineFonts>\
        </AddressObject>\
        <Bounds X="326" Y="115.2" Width="2232" Height="825" />\
    </ObjectInfo>\
</DieCutLabel>';

var rightPrinterData = '<?xml version="1.0" encoding="utf-8"?>\
<ContinuousLabel Version="8.0" Units="twips">\
    <PaperOrientation>Landscape</PaperOrientation>\
    <Id>Continuous</Id>\
    <PaperName>30270 Continuous</PaperName>\
    <LengthMode>Auto</LengthMode>\
    <LabelLength>7200</LabelLength>\
    <RootCell>\
        <Length>7200</Length>\
        <LengthMode>Auto</LengthMode>\
        <BorderWidth>0</BorderWidth>\
        <BorderStyle>Solid</BorderStyle>\
        <BorderColor Alpha="255" Red="0" Green="0" Blue="0" />\
        <SubcellsOrientation>Horizontal</SubcellsOrientation>\
        <Subcells>\
            <Cell>\
                <TextObject>\
                    <Name>Text</Name>\
                    <ForeColor Alpha="255" Red="0" Green="0" Blue="0" />\
                    <BackColor Alpha="0" Red="255" Green="255" Blue="255" />\
                    <LinkedObjectName></LinkedObjectName>\
                    <Rotation>Rotation0</Rotation>\
                    <IsMirrored>False</IsMirrored>\
                    <IsVariable>True</IsVariable>\
                    <HorizontalAlignment>Center</HorizontalAlignment>\
                    <VerticalAlignment>Middle</VerticalAlignment>\
                    <TextFitMode>ShrinkToFit</TextFitMode>\
                    <UseFullFontHeight>True</UseFullFontHeight>\
                    <Verticalized>False</Verticalized>\
                    <StyledText>\
                        <Element>\
                            <String>TicketNum</String>\
                            <Attributes>\
                                <Font Family="Arial" Size="68" Bold="True" Italic="False" Underline="False" Strikeout="False" />\
                                <ForeColor Alpha="255" Red="0" Green="0" Blue="0" />\
                            </Attributes>\
                        </Element>\
                        <Element>\
                            <String>LastName</String>\
                            <Attributes>\
                                <Font Family="Arial" Size="26" Bold="False" Italic="False" Underline="False" Strikeout="False" />\
                                <ForeColor Alpha="255" Red="0" Green="0" Blue="0" />\
                            </Attributes>\
                        </Element>\
                    </StyledText>\
                </TextObject>\
                <ObjectMargin Left="0" Top="0" Right="0" Bottom="0" />\
                <Length>5040</Length>\
                <LengthMode>Fixed</LengthMode>\
                <BorderWidth>0</BorderWidth>\
                <BorderStyle>Solid</BorderStyle>\
                <BorderColor Alpha="255" Red="0" Green="0" Blue="0" />\
            </Cell>\
        </Subcells>\
</RootCell>\
</ContinuousLabel>';