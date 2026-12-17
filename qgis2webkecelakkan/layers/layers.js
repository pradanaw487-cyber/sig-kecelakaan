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
    <img src="styles/legend/LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1_0.png" />  27794000 - 603766667 <br />\
    <img src="styles/legend/LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1_1.png" />  603766667 - 972700000 <br />\
    <img src="styles/legend/LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1_2.png" />  972700000 - 1781600000 <br />'
        });

lyr_sig_0.setVisible(true);lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.setVisible(true);
var layersList = [lyr_sig_0,lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1];
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'Kabupaten/Kota', 'WADMPR': 'Provinsi', 'kecelakaan': 'kecelakaan', 'mengiggal': 'mengiggal', 'lukaberat': 'lukaberat', 'lukaringan': 'lukaringan', 'krgmatrial': 'krgmatrial', });
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'kecelakaan': 'TextEdit', 'mengiggal': 'TextEdit', 'lukaberat': 'TextEdit', 'lukaringan': 'TextEdit', 'krgmatrial': 'TextEdit', });
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.set('fieldLabels', {'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'header label', 'WADMPR': 'header label', 'kecelakaan': 'header label', 'mengiggal': 'header label', 'lukaberat': 'header label', 'lukaringan': 'header label', 'krgmatrial': 'header label', });
lyr_LapakGIScom_BATAS_KABKOTA_AR_EDISI_JULI_2026__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});