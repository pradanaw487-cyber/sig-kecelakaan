var wms_layers = [];

        var lyr_sig_0 = new ol.layer.Tile({
            'title': 'sig_0',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });var format_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1 = new ol.format.GeoJSON();
var features_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1 = format_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.readFeatures(json_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.addFeatures(features_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1);var lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1, 
                style: style_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1,
    title: '[LapakGIS.com]_BATAS_KABKOTA_AR_EDISI_JULI_2026_<br />\
    <img src="styles/legend/LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1_0.png" />  130474 - 496714 <br />\
    <img src="styles/legend/LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1_1.png" />  496714 - 697166 <br />\
    <img src="styles/legend/LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1_2.png" />  697166 - 2036423 <br />'
        });

lyr_sig_0.setVisible(true);lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.setVisible(true);
var layersList = [lyr_sig_0,lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1];
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.set('fieldAliases', {'WADMKK': 'Kabupaten/Kota', 'WADMPR': 'Provinsi', 'penumpang': 'penumpang', 'bus': 'bus', 'truk': 'truk', 'spd motor': 'spd motor', 'jumlah': 'jumlah', });
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.set('fieldImages', {'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'penumpang': 'TextEdit', 'bus': 'TextEdit', 'truk': 'TextEdit', 'spd motor': 'TextEdit', 'jumlah': 'TextEdit', });
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.set('fieldLabels', {'WADMKK': 'inline label', 'WADMPR': 'inline label', 'penumpang': 'inline label', 'bus': 'inline label', 'truk': 'inline label', 'spd motor': 'inline label', 'jumlah': 'inline label', });
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});