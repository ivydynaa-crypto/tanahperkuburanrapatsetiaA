var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PUSARAUNAVALAIBLE_1 = new ol.format.GeoJSON();
var features_PUSARAUNAVALAIBLE_1 = format_PUSARAUNAVALAIBLE_1.readFeatures(json_PUSARAUNAVALAIBLE_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PUSARAUNAVALAIBLE_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PUSARAUNAVALAIBLE_1.addFeatures(features_PUSARAUNAVALAIBLE_1);
var lyr_PUSARAUNAVALAIBLE_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PUSARAUNAVALAIBLE_1, 
                style: style_PUSARAUNAVALAIBLE_1,
                popuplayertitle: 'PUSARA UNAVALAIBLE',
                interactive: true,
                title: '<img src="styles/legend/PUSARAUNAVALAIBLE_1.png" /> PUSARA UNAVALAIBLE'
            });
var format_PUSARAAVAILABLE_2 = new ol.format.GeoJSON();
var features_PUSARAAVAILABLE_2 = format_PUSARAAVAILABLE_2.readFeatures(json_PUSARAAVAILABLE_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PUSARAAVAILABLE_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PUSARAAVAILABLE_2.addFeatures(features_PUSARAAVAILABLE_2);
var lyr_PUSARAAVAILABLE_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PUSARAAVAILABLE_2, 
                style: style_PUSARAAVAILABLE_2,
                popuplayertitle: 'PUSARA AVAILABLE',
                interactive: true,
                title: '<img src="styles/legend/PUSARAAVAILABLE_2.png" /> PUSARA AVAILABLE'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_PUSARAUNAVALAIBLE_1.setVisible(true);lyr_PUSARAAVAILABLE_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_PUSARAUNAVALAIBLE_1,lyr_PUSARAAVAILABLE_2];
lyr_PUSARAUNAVALAIBLE_1.set('fieldAliases', {'id': 'id', 'TANAH 2': 'TANAH 2', 'NO_LOT': 'NO_LOT', '_NAMA_SIMATI': '_NAMA_SIMATI', '_JANTINA': '_JANTINA', '_TARIKH_KEMATIAN': '_TARIKH_KEMATIAN', '_LATITUDE': '_LATITUDE', '_LONGITUDE': '_LONGITUDE', });
lyr_PUSARAAVAILABLE_2.set('fieldAliases', {'id': 'id', 'LOT TANAH': 'LOT TANAH', '_NAMA_SIMATI': '_NAMA_SIMATI', '_JANTINA': '_JANTINA', '_TARIKH_KEMATIAN': '_TARIKH_KEMATIAN', '_LATITUDE': '_LATITUDE', '_LONGITUDE': '_LONGITUDE', });
lyr_PUSARAUNAVALAIBLE_1.set('fieldImages', {'id': 'TextEdit', 'TANAH 2': 'TextEdit', 'NO_LOT': 'TextEdit', '_NAMA_SIMATI': '', '_JANTINA': '', '_TARIKH_KEMATIAN': '', '_LATITUDE': '', '_LONGITUDE': '', });
lyr_PUSARAAVAILABLE_2.set('fieldImages', {'id': 'TextEdit', 'LOT TANAH': 'TextEdit', '_NAMA_SIMATI': '', '_JANTINA': '', '_TARIKH_KEMATIAN': '', '_LATITUDE': '', '_LONGITUDE': '', });
lyr_PUSARAUNAVALAIBLE_1.set('fieldLabels', {'id': 'no label', 'TANAH 2': 'header label - visible with data', 'NO_LOT': 'header label - visible with data', '_NAMA_SIMATI': 'header label - visible with data', '_JANTINA': 'header label - visible with data', '_TARIKH_KEMATIAN': 'header label - visible with data', '_LATITUDE': 'header label - visible with data', '_LONGITUDE': 'header label - visible with data', });
lyr_PUSARAAVAILABLE_2.set('fieldLabels', {'id': 'no label', 'LOT TANAH': 'no label', '_NAMA_SIMATI': 'header label - visible with data', '_JANTINA': 'header label - visible with data', '_TARIKH_KEMATIAN': 'header label - visible with data', '_LATITUDE': 'header label - visible with data', '_LONGITUDE': 'header label - visible with data', });
lyr_PUSARAAVAILABLE_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});