var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ADMINISTRASIDESA_AR_25K_1 = new ol.format.GeoJSON();
var features_ADMINISTRASIDESA_AR_25K_1 = format_ADMINISTRASIDESA_AR_25K_1.readFeatures(json_ADMINISTRASIDESA_AR_25K_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASIDESA_AR_25K_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIDESA_AR_25K_1.addFeatures(features_ADMINISTRASIDESA_AR_25K_1);
var lyr_ADMINISTRASIDESA_AR_25K_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIDESA_AR_25K_1,
maxResolution:18.939140414113243,
 
                style: style_ADMINISTRASIDESA_AR_25K_1,
                popuplayertitle: 'ADMINISTRASIDESA_AR_25K',
                interactive: true,
    title: 'ADMINISTRASIDESA_AR_25K<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_0.png" /> Banjaranyar<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_1.png" /> Gembyang<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_2.png" /> Gongseng<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_3.png" /> Kalimas<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_4.png" /> Kalitorong<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_5.png" /> Karangmoncol<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_6.png" /> Kecepit<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_7.png" /> Kejene<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_8.png" /> Kreyo<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_9.png" /> Lodaya<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_10.png" /> Mangli<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_11.png" /> Mejagong<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_12.png" /> Penusupan<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_13.png" /> Randudongkal<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_14.png" /> Rembul<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_15.png" /> Semaya<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_16.png" /> Semingkir<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_17.png" /> Tanahbaya<br />\
    <img src="styles/legend/ADMINISTRASIDESA_AR_25K_1_18.png" /> <br />'
        });
var format_PointBalaidesa_2 = new ol.format.GeoJSON();
var features_PointBalaidesa_2 = format_PointBalaidesa_2.readFeatures(json_PointBalaidesa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointBalaidesa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointBalaidesa_2.addFeatures(features_PointBalaidesa_2);
var lyr_PointBalaidesa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointBalaidesa_2,
maxResolution:18.939140414113243,
 
                style: style_PointBalaidesa_2,
                popuplayertitle: 'Point Balaidesa',
                interactive: true,
                title: '<img src="styles/legend/PointBalaidesa_2.png" /> Point Balaidesa'
            });
var format_PointKecamatan_3 = new ol.format.GeoJSON();
var features_PointKecamatan_3 = format_PointKecamatan_3.readFeatures(json_PointKecamatan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointKecamatan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointKecamatan_3.addFeatures(features_PointKecamatan_3);
var lyr_PointKecamatan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointKecamatan_3, 
                style: style_PointKecamatan_3,
                popuplayertitle: 'Point Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/PointKecamatan_3.png" /> Point Kecamatan'
            });
var format_Poligon_Batas_KecRddk_4 = new ol.format.GeoJSON();
var features_Poligon_Batas_KecRddk_4 = format_Poligon_Batas_KecRddk_4.readFeatures(json_Poligon_Batas_KecRddk_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Poligon_Batas_KecRddk_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Poligon_Batas_KecRddk_4.addFeatures(features_Poligon_Batas_KecRddk_4);
var lyr_Poligon_Batas_KecRddk_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Poligon_Batas_KecRddk_4, 
                style: style_Poligon_Batas_KecRddk_4,
                popuplayertitle: 'Poligon_Batas_Kec.Rddk',
                interactive: true,
                title: '<img src="styles/legend/Poligon_Batas_KecRddk_4.png" /> Poligon_Batas_Kec.Rddk'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_ADMINISTRASIDESA_AR_25K_1.setVisible(true);lyr_PointBalaidesa_2.setVisible(true);lyr_PointKecamatan_3.setVisible(true);lyr_Poligon_Batas_KecRddk_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_ADMINISTRASIDESA_AR_25K_1,lyr_PointBalaidesa_2,lyr_PointKecamatan_3,lyr_Poligon_Batas_KecRddk_4];
lyr_ADMINISTRASIDESA_AR_25K_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_PointBalaidesa_2.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_PointKecamatan_3.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', });
lyr_Poligon_Batas_KecRddk_4.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'NamaCamat': 'NamaCamat', 'Luas': 'Luas', 'JumlahDesa': 'JumlahDesa', 'JmlPenddk': 'JmlPenddk', });
lyr_ADMINISTRASIDESA_AR_25K_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_PointBalaidesa_2.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_PointKecamatan_3.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', });
lyr_Poligon_Batas_KecRddk_4.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'NamaCamat': 'TextEdit', 'Luas': 'TextEdit', 'JumlahDesa': 'TextEdit', 'JmlPenddk': 'TextEdit', });
lyr_ADMINISTRASIDESA_AR_25K_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_PointBalaidesa_2.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_PointKecamatan_3.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', });
lyr_Poligon_Batas_KecRddk_4.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'NamaCamat': 'no label', 'Luas': 'no label', 'JumlahDesa': 'no label', 'JmlPenddk': 'no label', });
lyr_Poligon_Batas_KecRddk_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});